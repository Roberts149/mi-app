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

    pv = new PlayerView(this);
    pv.setFocusable(true);
    pv.setControllerShowTimeoutMs(4000);
    pv.setShowBuffering(PlayerView.SHOW_BUFFERING_ALWAYS);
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
    pv.setControllerVisibilityListener((PlayerView.ControllerVisibilityListener) vis ->
        tit.setVisibility(vis == View.VISIBLE ? View.VISIBLE : View.GONE));

    setContentView(raiz);
    ocultarBarras();

    DefaultHttpDataSource.Factory http = new DefaultHttpDataSource.Factory()
        .setUserAgent("VLC/3.0.20 LibVLC/3.0.20")
        .setAllowCrossProtocolRedirects(true)
        .setConnectTimeoutMs(15000)
        .setReadTimeoutMs(20000);
    player = new ExoPlayer.Builder(this)
        .setMediaSourceFactory(new DefaultMediaSourceFactory(http))
        .build();
    pv.setPlayer(player);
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

  // Control remoto: OK muestra titulo y controles; flechas mueven la barra
  @Override
  public boolean dispatchKeyEvent(KeyEvent e) {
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
