
import android.app.Activity;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.media3.common.MediaItem;
import androidx.media3.common.PlaybackException;
import androidx.media3.common.Player;
import androidx.media3.datasource.DefaultHttpDataSource;
import androidx.media3.exoplayer.ExoPlayer;
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory;
import androidx.media3.ui.PlayerView;

// Reproductor integrado de MRCASCADAS IPTV (Media3 ExoPlayer) - paso 1
public class PlayerActivity extends Activity {
  private ExoPlayer player;
  private PlayerView pv;
  private TextView tit;
  private boolean botones = false; // true cuando bajaste a los botones (engrane)

  @Override
  protected void onCreate(Bundle estado) {
    super.onCreate(estado);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    String url = getIntent().getStringExtra("url");
    String titulo = getIntent().getStringExtra("titulo");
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
    player.addListener(new Player.Listener() {
      @Override
      public void onPlayerError(PlaybackException e) {
        Toast.makeText(PlayerActivity.this,
            "No se pudo reproducir (" + e.getErrorCodeName() + "). Prueba otro reproductor en Listas y ajustes.",
            Toast.LENGTH_LONG).show();
      }
    });
    player.setMediaItem(MediaItem.fromUri(Uri.parse(url)));
    player.prepare();
    player.setPlayWhenReady(true);
    pv.requestFocus();
    pv.showController();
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
  // Flecha abajo: pasas a los botones (engrane) y las flechas se mueven entre ellos; flecha arriba regresa.
  @Override
  public boolean dispatchKeyEvent(KeyEvent e) {
    if (pv != null && player != null) {
      int k = e.getKeyCode();
      boolean flecha = k == KeyEvent.KEYCODE_DPAD_LEFT || k == KeyEvent.KEYCODE_DPAD_RIGHT;
      boolean ok = k == KeyEvent.KEYCODE_DPAD_CENTER || k == KeyEvent.KEYCODE_ENTER;
      boolean visible = pv.isControllerFullyVisible();
      if (e.getAction() == KeyEvent.ACTION_DOWN) {
        // Flecha abajo con los controles a la vista: pasas a moverte entre botones
        if (k == KeyEvent.KEYCODE_DPAD_DOWN && visible) botones = true;
        // Flecha arriba: vuelves al modo adelantar/atrasar
        if (k == KeyEvent.KEYCODE_DPAD_UP) botones = false;
      }
      boolean libre = !botones || !visible;
      if (libre && (flecha || ok)) {
        if (e.getAction() == KeyEvent.ACTION_DOWN) {
          if (flecha) {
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
    if (player != null) player.pause();
  }

  @Override
  protected void onDestroy() {
    if (player != null) {
      player.release();
      player = null;
    }
    super.onDestroy();
  }
}
