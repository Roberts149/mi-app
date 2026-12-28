
import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.media3.common.C;
import androidx.media3.common.MediaItem;
import androidx.media3.common.PlaybackException;
import androidx.media3.common.Player;
import androidx.media3.common.TrackSelectionOverride;
import androidx.media3.common.TrackSelectionParameters;
import androidx.media3.datasource.DefaultHttpDataSource;
import androidx.media3.exoplayer.ExoPlayer;
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory;
import androidx.media3.ui.PlayerView;

// Reproductor integrado de MRCASCADAS IPTV MAX+ (Media3 ExoPlayer)
public class PlayerActivity extends Activity {
  private ExoPlayer player;
  private PlayerView pv;
  private TextView tit;
  private String url;
  private boolean botones = false; // true cuando bajaste a los botones (engrane)
  private int ajuste = 0;          // 0 normal, 1-3 zoom 115/133/150%, 4 estirar
  private boolean listo = false;   // true cuando ya empezo a reproducir (para recordar lo que elijas)
  private int intentos = 0;       // reintentos automaticos cuando un canal en vivo se corta
  private String[] canNombres, canUrls;   // canales cercanos, para pasar de uno a otro
  private int canI = -1;
  private final Handler h = new Handler(Looper.getMainLooper());
  private final Runnable cadaRato = new Runnable() {
    @Override
    public void run() {
      guardarPos();
      h.postDelayed(this, 15000);
    }
  };

  @Override
  protected void onCreate(Bundle estado) {
    super.onCreate(estado);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    url = getIntent().getStringExtra("url");
    String titulo = getIntent().getStringExtra("titulo");
    canNombres = getIntent().getStringArrayExtra("can_n");
    canUrls = getIntent().getStringArrayExtra("can_u");
    canI = getIntent().getIntExtra("can_i", -1);
    if (canNombres == null || canUrls == null || canNombres.length != canUrls.length || canNombres.length < 2 || canI < 0 || canI >= canUrls.length) {
      canNombres = null;
      canUrls = null;
      canI = -1;
    }
    if (url == null || url.isEmpty()) {
      finish();
      return;
    }

    FrameLayout raiz = new FrameLayout(this);
    raiz.setBackgroundColor(Color.BLACK);
    // Margen de seguridad: muchas teles recortan los bordes de la imagen
    android.util.DisplayMetrics dm = getResources().getDisplayMetrics();
    int mx = (int) (dm.widthPixels * 0.05f);
    int my = (int) (dm.heightPixels * 0.05f);
    raiz.setPadding(mx, my, mx, my);

    pv = new PlayerView(this);
    pv.setFocusable(true);
    pv.setControllerShowTimeoutMs(4000);
    pv.setShowBuffering(PlayerView.SHOW_BUFFERING_ALWAYS);
    pv.setShowPreviousButton(false);
    pv.setShowNextButton(false);
    pv.setShowRewindButton(true);
    pv.setShowFastForwardButton(true);
    pv.setShowSubtitleButton(true); // boton CC: aparece solo si la pelicula trae subtitulos
    raiz.addView(pv, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

    // Titulo arriba: aparece junto con los controles (al presionar OK)
    tit = new TextView(this);
    tit.setText(titulo == null ? "" : titulo);
    tit.setTextColor(Color.WHITE);
    tit.setTextSize(20);
    tit.setSingleLine(true);
    tit.setEllipsize(android.text.TextUtils.TruncateAt.END);
    tit.setBackgroundColor(0xAA000000);
    int pad = (int) (14 * getResources().getDisplayMetrics().density);
    tit.setPadding(pad * 2, pad, pad * 2, pad);
    FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.TOP);
    raiz.addView(tit, lp);
    pv.setControllerVisibilityListener((PlayerView.ControllerVisibilityListener) vis -> {
      tit.setVisibility(vis == View.VISIBLE ? View.VISIBLE : View.GONE);
      if (vis != View.VISIBLE) {
        botones = false;
        pv.requestFocus();
      } else {
        quitarAnteriorSiguiente();
      }
    });

    setContentView(raiz);
    ocultarBarras();

    DefaultHttpDataSource.Factory http = new DefaultHttpDataSource.Factory()
        .setUserAgent("VLC/3.0.20 LibVLC/3.0.20")
        .setAllowCrossProtocolRedirects(true)
        .setConnectTimeoutMs(15000)
        .setReadTimeoutMs(20000);
    player = new ExoPlayer.Builder(this)
        .setSeekBackIncrementMs(10000)
        .setSeekForwardIncrementMs(30000)
        .setMediaSourceFactory(new DefaultMediaSourceFactory(http))
        .build();
    pv.setPlayer(player);
    pv.setShowPreviousButton(false);
    pv.setShowNextButton(false);
    quitarAnteriorSiguiente();

    aplicarPreferencias();
    ajuste = getSharedPreferences("mrcexo", 0).getInt("zoomnivel", 0);
    aplicarAjuste(false);
    player.addListener(new Player.Listener() {
      @Override
      public void onPlayerError(PlaybackException e) {
        // Canal en vivo: reintenta solo (3 veces) antes de avisar; la 2a vez prueba la otra forma (.ts o .m3u8)
        boolean vivo = url.contains("/live/") || player.isCurrentMediaItemLive();
        if (vivo && intentos < 3) {
          intentos++;
          final String destino = (intentos == 2) ? alternar(url) : url;
          Toast.makeText(PlayerActivity.this, "Reintentando (" + intentos + " de 3)...", Toast.LENGTH_SHORT).show();
          h.postDelayed(new Runnable() {
            @Override
            public void run() {
              if (player == null) return;
              player.setMediaItem(MediaItem.fromUri(Uri.parse(destino)));
              player.prepare();
              player.setPlayWhenReady(true);
            }
          }, 1500);
          return;
        }
        Toast.makeText(PlayerActivity.this,
            "No se pudo reproducir (" + e.getErrorCodeName() + "). Prueba otro reproductor en Listas y ajustes.",
            Toast.LENGTH_LONG).show();
      }

      @Override
      public void onPlaybackStateChanged(int estadoReprod) {
        if (estadoReprod == Player.STATE_READY) { listo = true; intentos = 0; }
      }

      // Recuerda el audio y los subtitulos que elijas en el engrane
      @Override
      public void onTrackSelectionParametersChanged(TrackSelectionParameters p) {
        if (!listo) return;
        recordarEleccion(p);
      }
    });

    // Seguir donde quedo (misma memoria "mrcpos" que usan VLC, Nova y Just Player)
    long inicio = getSharedPreferences("mrcpos", 0).getLong(url, 0);
    if (inicio > 10000) {
      player.setMediaItem(MediaItem.fromUri(Uri.parse(url)), inicio);
      long seg = inicio / 1000;
      String t = seg >= 3600
          ? String.format("%d:%02d:%02d", seg / 3600, (seg % 3600) / 60, seg % 60)
          : String.format("%d:%02d", seg / 60, seg % 60);
      Toast.makeText(this, "Continuando desde " + t, Toast.LENGTH_SHORT).show();
    } else {
      player.setMediaItem(MediaItem.fromUri(Uri.parse(url)));
    }
    player.prepare();
    player.setPlayWhenReady(true);
    pv.requestFocus();
    pv.showController();
    h.postDelayed(cadaRato, 15000);
  }

  // Pasa al canal siguiente (+1) o anterior (-1) de la lista, sin salir del reproductor
  private void cambiarCanal(int paso) {
    if (canUrls == null || player == null) return;
    int n = canUrls.length;
    canI = ((canI + paso) % n + n) % n;
    url = canUrls[canI];
    intentos = 0;
    listo = false;
    tit.setText(canNombres[canI]);
    player.setMediaItem(MediaItem.fromUri(Uri.parse(url)));
    player.prepare();
    player.setPlayWhenReady(true);
    pv.showController();
    Toast.makeText(this, canNombres[canI], Toast.LENGTH_SHORT).show();
  }

  // Canal Xtream: la misma senal se puede pedir como .ts o como .m3u8
  private String alternar(String u) {
    if (u.endsWith(".m3u8")) return u.substring(0, u.length() - 5) + ".ts";
    if (u.endsWith(".ts")) return u.substring(0, u.length() - 3) + ".m3u8";
    return u;
  }

  // Audio en espanol y subtitulos apagados, o lo ultimo que elegiste
  private void aplicarPreferencias() {
    SharedPreferences e = getSharedPreferences("mrcexo", 0);
    String audio = e.getString("audio", "es");
    String sub = e.getString("sub", "off");
    TrackSelectionParameters.Builder b = player.getTrackSelectionParameters().buildUpon()
        .setPreferredAudioLanguage(audio);
    if (sub.equals("off")) {
      b.setTrackTypeDisabled(C.TRACK_TYPE_TEXT, true);
    } else {
      b.setTrackTypeDisabled(C.TRACK_TYPE_TEXT, false).setPreferredTextLanguage(sub);
    }
    player.setTrackSelectionParameters(b.build());
  }

  private void recordarEleccion(TrackSelectionParameters p) {
    String audio = null;
    String sub = null;
    for (TrackSelectionOverride o : p.overrides.values()) {
      if (o.mediaTrackGroup.length == 0) continue;
      String lang = o.mediaTrackGroup.getFormat(0).language;
      if (lang == null) lang = "und";
      if (o.mediaTrackGroup.type == C.TRACK_TYPE_AUDIO) audio = lang;
      if (o.mediaTrackGroup.type == C.TRACK_TYPE_TEXT) sub = lang;
    }
    SharedPreferences.Editor ed = getSharedPreferences("mrcexo", 0).edit();
    if (audio == null) ed.remove("audio"); else ed.putString("audio", audio);
    if (p.disabledTrackTypes.contains(C.TRACK_TYPE_TEXT) || sub == null) ed.putString("sub", "off");
    else ed.putString("sub", sub);
    ed.apply();
  }

  // Tamano de pantalla: normal, tres niveles de zoom (quitan las barras negras que ya trae la
  // pelicula) y estirar. El zoom agranda la imagen y recorta los costados.
  private void aplicarAjuste(boolean avisar) {
    float z = 1f;
    int modo = androidx.media3.ui.AspectRatioFrameLayout.RESIZE_MODE_FIT;
    String nombre;
    if (ajuste == 1) { z = 1.15f; nombre = "Zoom 115%"; }
    else if (ajuste == 2) { z = 1.33f; nombre = "Zoom 133%"; }
    else if (ajuste == 3) { z = 1.5f; nombre = "Zoom 150%"; }
    else if (ajuste == 4) { modo = androidx.media3.ui.AspectRatioFrameLayout.RESIZE_MODE_FILL; nombre = "Estirar (llena la pantalla)"; }
    else { nombre = "Normal"; }
    pv.setResizeMode(modo);
    View v = null;
    int id = getResources().getIdentifier("exo_content_frame", "id", getPackageName());
    if (id != 0) v = pv.findViewById(id);
    if (v == null) v = pv.getVideoSurfaceView();
    if (v != null) {
      v.setScaleX(z);
      v.setScaleY(z);
    }
    if (avisar) {
      Toast.makeText(this, "Pantalla: " + nombre, Toast.LENGTH_SHORT).show();
      getSharedPreferences("mrcexo", 0).edit().putInt("zoomnivel", ajuste).apply();
    }
  }

  private void guardarPos() {
    if (player == null || url == null) return;
    SharedPreferences g = getSharedPreferences("mrcpos", 0);
    long pos = player.getCurrentPosition();
    long dur = player.getDuration();
    if (player.getPlaybackState() == Player.STATE_ENDED || (dur > 0 && pos > dur * 0.97)) {
      g.edit().remove(url).apply();
      return;
    }
    if (pos > 10000 && (dur <= 0 || dur > 600000) && !url.contains("/live/") && !player.isCurrentMediaItemLive()) {
      g.edit().putLong(url, pos).apply();
    }
  }

  // Esconde los botones anterior y siguiente (en una pelicula solo mandaban al inicio)
  private void quitarAnteriorSiguiente() {
    String[] nombres = {"exo_prev", "exo_next"};
    for (String n : nombres) {
      int id = getResources().getIdentifier(n, "id", getPackageName());
      if (id == 0) continue;
      View v = pv.findViewById(id);
      if (v != null) v.setVisibility(View.GONE);
    }
  }

  private void ocultarBarras() {
    getWindow().getDecorView().setSystemUiVisibility(
        View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  @Override
  public void onWindowFocusChanged(boolean tiene) {
    super.onWindowFocusChanged(tiene);
    if (tiene) ocultarBarras();
  }

  // Control remoto: izquierda/derecha adelantan o atrasan, OK pausa y muestra controles.
  // Flecha arriba (controles ocultos): cambia el tamano de pantalla.
  // Flecha abajo: pasas a los botones (engrane) y las flechas se mueven entre ellos; flecha arriba regresa.
  @Override
  public boolean dispatchKeyEvent(KeyEvent e) {
    // Atras con los controles a la vista: solo los esconde (como tocar la pantalla). Con controles ocultos, sale.
    if (pv != null && player != null && e.getKeyCode() == KeyEvent.KEYCODE_BACK && pv.isControllerFullyVisible()) {
      if (e.getAction() == KeyEvent.ACTION_DOWN) {
        botones = false;
        pv.hideController();
        pv.requestFocus();
      }
      return true;
    }
    if (pv != null && player != null) {
      int k = e.getKeyCode();
      boolean flecha = k == KeyEvent.KEYCODE_DPAD_LEFT || k == KeyEvent.KEYCODE_DPAD_RIGHT;
      boolean ok = k == KeyEvent.KEYCODE_DPAD_CENTER || k == KeyEvent.KEYCODE_ENTER;
      boolean visible = pv.isControllerFullyVisible();
      if (e.getAction() == KeyEvent.ACTION_DOWN) {
        if (k == KeyEvent.KEYCODE_DPAD_DOWN && visible) botones = true;
        if (k == KeyEvent.KEYCODE_DPAD_UP) botones = false;
      }
      if (k == KeyEvent.KEYCODE_DPAD_UP && !visible) {
        if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0) {
          ajuste = (ajuste + 1) % 5;
          aplicarAjuste(true);
        }
        return true;
      }
      // Si el cursor del control esta sobre la barra del tiempo, las flechas la mueven ellas (no adelantan 10 o 30 s)
      boolean enBarra = visible && getCurrentFocus() instanceof androidx.media3.ui.TimeBar;
      boolean libre = (!botones || !visible) && !enBarra;
      if (libre && (flecha || ok)) {
        if (e.getAction() == KeyEvent.ACTION_DOWN) {
          if (flecha && canUrls != null && (url.contains("/live/") || player.isCurrentMediaItemLive())) {
            if (e.getRepeatCount() == 0) cambiarCanal(k == KeyEvent.KEYCODE_DPAD_LEFT ? -1 : 1);
          } else if (flecha) {
            if (!player.isCurrentMediaItemSeekable()) {
              // Este archivo no deja saltar: no intentamos, para que no se reinicie la pelicula
              if (e.getRepeatCount() == 0) Toast.makeText(this, "Esta pelicula no se puede adelantar aqui", Toast.LENGTH_SHORT).show();
              return true;
            }
            boolean atras = k == KeyEvent.KEYCODE_DPAD_LEFT;
            long paso = e.getRepeatCount() > 6 ? 60000 : (atras ? 10000 : 30000);
            long pos = player.getCurrentPosition() + (atras ? -paso : paso);
            long dur = player.getDuration();
            if (pos < 0) pos = 0;
            if (dur > 0 && pos > dur - 1000) pos = dur - 1000;
            player.seekTo(pos);
            pv.showController();
          } else if (e.getRepeatCount() == 0) {
            player.setPlayWhenReady(!player.getPlayWhenReady());
            pv.showController();
          }
        }
        return true;
      }
    }
    if (pv != null && pv.dispatchKeyEvent(e)) return true;
    return super.dispatchKeyEvent(e);
  }

  @Override
  protected void onStop() {
    super.onStop();
    h.removeCallbacks(cadaRato);
    guardarPos();
    if (player != null) player.pause();
  }

  @Override
  protected void onDestroy() {
    h.removeCallbacks(cadaRato);
    if (player != null) {
      guardarPos();
      player.release();
      player = null;
    }
    super.onDestroy();
  }
}
