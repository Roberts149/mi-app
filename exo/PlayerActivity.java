import android.app.Activity;
import android.app.AlertDialog;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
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
import androidx.media3.common.util.UnstableApi;
import androidx.media3.datasource.DefaultHttpDataSource;
import androidx.media3.exoplayer.ExoPlayer;
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory;
import androidx.media3.ui.PlayerView;
import androidx.media3.common.Tracks;
import java.util.ArrayList;

// Reproductor integrado de MRCASCADAS IPTV MAX+ (Media3 ExoPlayer)
@UnstableApi
public class PlayerActivity extends Activity {
  private ExoPlayer player;
  private PlayerView pv;
  private TextView tit;
  private TextView engrane;
  private String url;
  private boolean botones = false;
  private int ajuste = 0;
  private boolean listo = false;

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

    if (url == null || url.isEmpty()) {
      finish();
      return;
    }

    FrameLayout raiz = new FrameLayout(this);
    raiz.setBackgroundColor(Color.BLACK);

    // Margen de seguridad para televisores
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

    raiz.addView(pv, new FrameLayout.LayoutParams(
        FrameLayout.LayoutParams.MATCH_PARENT,
        FrameLayout.LayoutParams.MATCH_PARENT));

    // Título de la película
    tit = new TextView(this);
    tit.setText(titulo == null ? "" : titulo);
    tit.setTextColor(Color.WHITE);
    tit.setTextSize(20);
    tit.setSingleLine(true);
    tit.setEllipsize(android.text.TextUtils.TruncateAt.END);
    tit.setBackgroundColor(0xAA000000);

    int pad = (int) (14 * getResources().getDisplayMetrics().density);
    tit.setPadding(pad * 2, pad, pad * 2, pad);

    FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
        FrameLayout.LayoutParams.MATCH_PARENT,
        FrameLayout.LayoutParams.WRAP_CONTENT,
        Gravity.TOP);

    raiz.addView(tit, lp);

    // NUEVO: botón visible de audio y subtítulos
    engrane = new TextView(this);
    engrane.setText("⚙");
    engrane.setTextColor(Color.WHITE);
    engrane.setTextSize(29);
    engrane.setGravity(Gravity.CENTER);
    engrane.setContentDescription("Configuración de audio y subtítulos");
    engrane.setFocusable(true);
    engrane.setClickable(true);
    engrane.setVisibility(View.GONE);

    GradientDrawable fondoEngrane = new GradientDrawable();
    fondoEngrane.setColor(0xCC202020);
    fondoEngrane.setCornerRadius(
        12 * getResources().getDisplayMetrics().density);
    engrane.setBackground(fondoEngrane);

    int lado = (int) (54 * getResources().getDisplayMetrics().density);
    FrameLayout.LayoutParams lpEngrane = new FrameLayout.LayoutParams(
        lado, lado, Gravity.TOP | Gravity.END);
    lpEngrane.topMargin =
        (int) (65 * getResources().getDisplayMetrics().density);
    lpEngrane.rightMargin =
        (int) (8 * getResources().getDisplayMetrics().density);

    raiz.addView(engrane, lpEngrane);

    engrane.setOnClickListener(v -> abrirMenuPistas());

    engrane.setOnFocusChangeListener((v, enfocado) -> {
      v.setAlpha(enfocado ? 1.0f : 0.85f);
    });

    pv.setControllerVisibilityListener(
        (PlayerView.ControllerVisibilityListener) vis -> {
      boolean visible = vis == View.VISIBLE;

      tit.setVisibility(visible ? View.VISIBLE : View.GONE);
      engrane.setVisibility(visible ? View.VISIBLE : View.GONE);

      if (!visible) {
        botones = false;
        pv.requestFocus();
      } else {
        quitarAnteriorSiguiente();
      }
    });

    setContentView(raiz);
    ocultarBarras();

    DefaultHttpDataSource.Factory http =
        new DefaultHttpDataSource.Factory()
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

    ajuste = getSharedPreferences("mrcexo", 0)
        .getInt("zoomnivel", 0);
    aplicarAjuste(false);

    player.addListener(new Player.Listener() {
      @Override
      public void onPlayerError(PlaybackException e) {
        Toast.makeText(PlayerActivity.this,
            "No se pudo reproducir (" + e.getErrorCodeName()
                + "). Prueba otro reproductor en Listas y ajustes.",
            Toast.LENGTH_LONG).show();
      }

      @Override
      public void onPlaybackStateChanged(int estadoReprod) {
        if (estadoReprod == Player.STATE_READY) {
          listo = true;
        }
      }

      // Recuerda el audio y los subtítulos elegidos
      @Override
      public void onTrackSelectionParametersChanged(
          TrackSelectionParameters p) {
        if (!listo) return;
        recordarEleccion(p);
      }
    });

    // Reanudar donde quedó la película
    long inicio = getSharedPreferences("mrcpos", 0)
        .getLong(url, 0);

    if (inicio > 10000) {
      player.setMediaItem(MediaItem.fromUri(Uri.parse(url)), inicio);

      long seg = inicio / 1000;
      String t = seg >= 3600
          ? String.format("%d:%02d:%02d",
              seg / 3600, (seg % 3600) / 60, seg % 60)
          : String.format("%d:%02d", seg / 60, seg % 60);

      Toast.makeText(this,
          "Continuando desde " + t,
          Toast.LENGTH_SHORT).show();
    } else {
      player.setMediaItem(MediaItem.fromUri(Uri.parse(url)));
    }

    player.prepare();
    player.setPlayWhenReady(true);

    pv.requestFocus();
    pv.showController();

    h.postDelayed(cadaRato, 15000);
  }

  // Menú principal de la tuerquita
  private void abrirMenuPistas() {
    if (player == null) return;

    final String[] opciones = {
        "Audio / Idioma",
        "Subtítulos"
    };

    new AlertDialog.Builder(this)
        .setTitle("Configuración del reproductor")
        .setItems(opciones, (dialog, cual) -> {
          if (cual == 0) {
            mostrarSelectorPista(
                C.TRACK_TYPE_AUDIO, "Seleccionar audio", false);
          } else if (cual == 1) {
            mostrarSelectorPista(
                C.TRACK_TYPE_TEXT, "Seleccionar subtítulos", true);
          }
        })
        .setOnDismissListener(dialog -> recuperarEnfoque())
        .show();
  }

  // Selector de pistas de Media3
  private void mostrarSelectorPista(
    int tipo, String titulo, boolean permitirDesactivar) {

  if (player == null) return;

  try {
    Tracks pistas = player.getCurrentTracks();

    ArrayList<Tracks.Group> grupos = new ArrayList<>();
    ArrayList<Integer> indices = new ArrayList<>();
    ArrayList<String> nombres = new ArrayList<>();

    if (permitirDesactivar) {
      nombres.add("Desactivar subtítulos");
    }

    int seleccionado = permitirDesactivar ? 0 : -1;

    for (Tracks.Group grupo : pistas.getGroups()) {
      if (grupo.getType() != tipo) continue;

      for (int i = 0; i < grupo.length; i++) {
        if (!grupo.isTrackSupported(i)) continue;

        androidx.media3.common.Format formato =
            grupo.getTrackFormat(i);

        String nombre = formato.label;

        if (nombre == null || nombre.trim().isEmpty()) {
          nombre = formato.language;
        }

        if (nombre == null || nombre.trim().isEmpty()
            || nombre.equals("und")) {
          nombre = "Pista " + (nombres.size() + 1);
        }

        grupos.add(grupo);
        indices.add(i);
        nombres.add(nombre);

        if (grupo.isTrackSelected(i)) {
          seleccionado = nombres.size() - 1;
        }
      }
    }

    boolean desactivado =
        player.getTrackSelectionParameters()
            .disabledTrackTypes.contains(tipo);

    if (permitirDesactivar && desactivado) {
      seleccionado = 0;
    }

    if (nombres.isEmpty()) {
      Toast.makeText(this,
          "No hay pistas disponibles.",
          Toast.LENGTH_LONG).show();
      return;
    }

    AlertDialog dialogo = new AlertDialog.Builder(this)
        .setTitle(titulo)
        .setSingleChoiceItems(
            nombres.toArray(new String[0]),
            seleccionado,
            (dialog, cual) -> {

              TrackSelectionParameters.Builder b =
                  player.getTrackSelectionParameters()
                      .buildUpon()
                      .clearOverridesOfType(tipo);

              if (permitirDesactivar && cual == 0) {
                b.setTrackTypeDisabled(tipo, true);
              } else {
                int posicion =
                    permitirDesactivar ? cual - 1 : cual;

                if (posicion < 0 || posicion >= grupos.size()) {
                  dialog.dismiss();
                  return;
                }

                b.setTrackTypeDisabled(tipo, false);

                b.addOverride(new TrackSelectionOverride(
                    grupos.get(posicion).getMediaTrackGroup(),
                    indices.get(posicion)));
              }

              player.setTrackSelectionParameters(b.build());
              dialog.dismiss();
            })
        .setNegativeButton("Cerrar", null)
        .create();

    dialogo.setOnDismissListener(d -> recuperarEnfoque());
    dialogo.show();

  } catch (Exception e) {
    Toast.makeText(this,
        "Error al mostrar las pistas: " + e.getMessage(),
        Toast.LENGTH_LONG).show();
  }
}

  private void recuperarEnfoque() {
    if (engrane != null && engrane.getVisibility() == View.VISIBLE) {
      engrane.requestFocus();
    } else if (pv != null) {
      pv.requestFocus();
    }
  }

  // Audio en español y subtítulos apagados por defecto
  private void aplicarPreferencias() {
    SharedPreferences e = getSharedPreferences("mrcexo", 0);

    String audio = e.getString("audio", "es");
    String sub = e.getString("sub", "off");

    TrackSelectionParameters.Builder b =
        player.getTrackSelectionParameters().buildUpon()
            .setPreferredAudioLanguage(audio);

    if (sub.equals("off")) {
      b.setTrackTypeDisabled(C.TRACK_TYPE_TEXT, true);
    } else {
      b.setTrackTypeDisabled(C.TRACK_TYPE_TEXT, false)
          .setPreferredTextLanguage(sub);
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

      if (o.mediaTrackGroup.type == C.TRACK_TYPE_AUDIO) {
        audio = lang;
      }

      if (o.mediaTrackGroup.type == C.TRACK_TYPE_TEXT) {
        sub = lang;
      }
    }

    SharedPreferences.Editor ed =
        getSharedPreferences("mrcexo", 0).edit();

    if (audio == null) {
      ed.remove("audio");
    } else {
      ed.putString("audio", audio);
    }

    if (p.disabledTrackTypes.contains(C.TRACK_TYPE_TEXT)
        || sub == null) {
      ed.putString("sub", "off");
    } else {
      ed.putString("sub", sub);
    }

    ed.apply();
  }

  // Tamaño de pantalla: normal, zoom y estirar
  private void aplicarAjuste(boolean avisar) {
    float z = 1f;

    int modo =
        androidx.media3.ui.AspectRatioFrameLayout.RESIZE_MODE_FIT;

    String nombre;

    if (ajuste == 1) {
      z = 1.15f;
      nombre = "Zoom 115%";
    } else if (ajuste == 2) {
      z = 1.33f;
      nombre = "Zoom 133%";
    } else if (ajuste == 3) {
      z = 1.5f;
      nombre = "Zoom 150%";
    } else if (ajuste == 4) {
      modo =
          androidx.media3.ui.AspectRatioFrameLayout.RESIZE_MODE_FILL;
      nombre = "Estirar (llena la pantalla)";
    } else {
      nombre = "Normal";
    }

    pv.setResizeMode(modo);

    View v = null;
    int id = getResources().getIdentifier(
        "exo_content_frame", "id", getPackageName());

    if (id != 0) v = pv.findViewById(id);
    if (v == null) v = pv.getVideoSurfaceView();

    if (v != null) {
      v.setScaleX(z);
      v.setScaleY(z);
    }

    if (avisar) {
      Toast.makeText(this,
          "Pantalla: " + nombre,
          Toast.LENGTH_SHORT).show();

      getSharedPreferences("mrcexo", 0)
          .edit().putInt("zoomnivel", ajuste).apply();
    }
  }

  private void guardarPos() {
    if (player == null || url == null) return;

    SharedPreferences g = getSharedPreferences("mrcpos", 0);

    long pos = player.getCurrentPosition();
    long dur = player.getDuration();

    if (player.getPlaybackState() == Player.STATE_ENDED
        || (dur > 0 && pos > dur * 0.97)) {
      g.edit().remove(url).apply();
      return;
    }

    if (pos > 10000
        && (dur <= 0 || dur > 600000)
        && !url.contains("/live/")
        && !player.isCurrentMediaItemLive()) {
      g.edit().putLong(url, pos).apply();
    }
  }

  // Oculta los botones anterior y siguiente
  private void quitarAnteriorSiguiente() {
    String[] nombres = {"exo_prev", "exo_next"};

    for (String n : nombres) {
      int id = getResources().getIdentifier(
          n, "id", getPackageName());

      if (id == 0) continue;

      View v = pv.findViewById(id);
      if (v != null) v.setVisibility(View.GONE);
    }
  }

  private void ocultarBarras() {
    getWindow().getDecorView().setSystemUiVisibility(
        View.SYSTEM_UI_FLAG_FULLSCREEN
        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  @Override
  public void onWindowFocusChanged(boolean tiene) {
    super.onWindowFocusChanged(tiene);
    if (tiene) ocultarBarras();
  }

  // Control remoto
  @Override
  public boolean dispatchKeyEvent(KeyEvent e) {
    if (pv != null && player != null) {
      int k = e.getKeyCode();

      boolean flecha =
          k == KeyEvent.KEYCODE_DPAD_LEFT
          || k == KeyEvent.KEYCODE_DPAD_RIGHT;

      boolean ok =
          k == KeyEvent.KEYCODE_DPAD_CENTER
          || k == KeyEvent.KEYCODE_ENTER;

      boolean visible = pv.isControllerFullyVisible();

      // Entrar a la tuerquita con flecha abajo
      if (visible && k == KeyEvent.KEYCODE_DPAD_DOWN) {
        if (e.getAction() == KeyEvent.ACTION_DOWN
            && e.getRepeatCount() == 0) {
          botones = true;
          if (engrane != null
              && engrane.getVisibility() == View.VISIBLE) {
            engrane.requestFocus();
          }
        }
        return true;
      }

      // Regresar al reproductor con flecha arriba
      if (botones && k == KeyEvent.KEYCODE_DPAD_UP) {
        if (e.getAction() == KeyEvent.ACTION_DOWN) {
          botones = false;
          pv.requestFocus();
        }
        return true;
      }

      // Abrir el menú con OK
      if (botones && visible && ok) {
        if (e.getAction() == KeyEvent.ACTION_DOWN
            && e.getRepeatCount() == 0) {
          abrirMenuPistas();
        }
        return true;
      }

      // Flecha arriba sin controles: cambiar tamaño
      if (k == KeyEvent.KEYCODE_DPAD_UP && !visible) {
        if (e.getAction() == KeyEvent.ACTION_DOWN
            && e.getRepeatCount() == 0) {
          ajuste = (ajuste + 1) % 5;
          aplicarAjuste(true);
        }
        return true;
      }

      boolean libre = !botones || !visible;

      if (libre && (flecha || ok)) {
        if (e.getAction() == KeyEvent.ACTION_DOWN) {
          if (flecha) {
            boolean atras =
                k == KeyEvent.KEYCODE_DPAD_LEFT;

            long paso = e.getRepeatCount() > 6
                ? 60000
                : (atras ? 10000 : 30000);

            long pos = player.getCurrentPosition()
                + (atras ? -paso : paso);

            long dur = player.getDuration();

            if (pos < 0) pos = 0;
            if (dur > 0 && pos > dur - 1000) {
              pos = dur - 1000;
            }

            player.seekTo(pos);
            pv.showController();

          } else if (e.getRepeatCount() == 0) {
            player.setPlayWhenReady(
                !player.getPlayWhenReady());
            pv.showController();
          }
        }
        return true;
      }
    }

    if (pv != null && pv.dispatchKeyEvent(e)) {
      return true;
    }

    return super.dispatchKeyEvent(e);
  }

  @Override
  protected void onStop() {
    super.onStop();

    h.removeCallbacks(cadaRato);
    guardarPos();

    if (player != null) {
      player.pause();
    }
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
