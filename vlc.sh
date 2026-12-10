set -e
J=$(find android/app/src/main/java -name MainActivity.java)
P=$(grep '^package' "$J")
cat > "$J" <<EOF
$P
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle state) {
    super.onCreate(state);
    getBridge().getWebView().addJavascriptInterface(new Object() {
      @JavascriptInterface
      public boolean abrir(String url) {
        try {
          // Orden por defecto: en TV Nova, Just Player y VLC; en celular VLC
          boolean tv = getPackageManager().hasSystemFeature("android.software.leanback");
          String[] base = tv
              ? new String[] {"org.courville.nova", "com.brouken.player", "org.videolan.vlc"}
              : new String[] {"org.videolan.vlc"};
          Intent i = new Intent(Intent.ACTION_VIEW);
          i.setDataAndType(Uri.parse(url), "video/*");
          // Espera a que se libere la conexion antes de abrir el reproductor
          new Handler(Looper.getMainLooper()).postDelayed(() -> {
            // Lee el reproductor elegido en Listas y ajustes
            getBridge().getWebView().evaluateJavascript("(localStorage.getItem('mrc.player')||'')+'|'+(localStorage.getItem('mrc.xpos')||'')", r -> {
              String s = r == null ? "" : r.replace('"', ' ').trim();
              int k = s.indexOf('|');
              String pref = k >= 0 ? s.substring(0, k) : s;
              long ms = 0;
              try {
                ms = k >= 0 ? Long.parseLong(s.substring(k + 1).trim()) : 0;
              } catch (Exception ex) {
                ms = 0;
              }
              String elegido = pref.contains("nova") ? "org.courville.nova"
                  : pref.contains("just") ? "com.brouken.player"
                  : pref.contains("vlc") ? "org.videolan.vlc" : "";
              java.util.ArrayList<String> lista = new java.util.ArrayList<>();
              if (!elegido.isEmpty()) lista.add(elegido);
              for (String app : base) {
                if (!lista.contains(app)) lista.add(app);
              }
              boolean abrio = false;
              for (String app : lista) {
                try {
                  i.setPackage(app);
                  i.removeExtra("position");
                  if (ms > 0) {
                    if (app.equals("com.brouken.player")) i.putExtra("position", (int) ms);
                    else i.putExtra("position", ms);
                  }
                  startActivity(i);
                  abrio = true;
                  break;
                } catch (Exception e) {
                  // Si falta ese reproductor, prueba con el siguiente
                }
              }
              if (!abrio) {
                aviso("Instala Nova Video Player o VLC para ver esta pelicula.");
              }
            });
          }, 2500);
          return true;
        } catch (Exception e) {
          return false;
        }
      }
    }, "MrcVlc");
  }

  // Control remoto: la app debe tener el foco (Fire TV)
  private void enfocar() {
    if (getBridge() == null) return;
    android.webkit.WebView w = getBridge().getWebView();
    w.setFocusable(true);
    w.setFocusableInTouchMode(true);
    if (!w.hasFocus()) w.requestFocus();
  }

  @Override
  public void onWindowFocusChanged(boolean tiene) {
    super.onWindowFocusChanged(tiene);
    if (tiene) enfocar();
  }

  @Override
  public boolean dispatchKeyEvent(android.view.KeyEvent tecla) {
    enfocar();
    return super.dispatchKeyEvent(tecla);
  }

  // Boton Atras: regresa dentro de la app; solo sale desde el inicio
  @Override
  public void onBackPressed() {
    android.webkit.WebView w = getBridge().getWebView();
    w.evaluateJavascript("(function(){var h=document.getElementById('vHome'),m=document.getElementById('modal');"
        + "if(h&&!h.classList.contains('hidden')&&m.classList.contains('hidden'))return false;history.back();return true})()",
        r -> { if (!"true".equals(r)) finish(); });
  }

  private void aviso(String texto) {
    new android.app.AlertDialog.Builder(this).setTitle("Aviso").setMessage(texto).setPositiveButton("OK", null).show();
  }
}
EOF

# Nuevo inicio
W=android/app/src/main/assets/public
cp inicio.js cascada.jpg "$W/"
sed -i 's#<script src="extras3.js"></script>#&<script src="inicio.js"></script><script src="extras4.js"></script>#' "$W/index.html"
[ -f www/extras4.js ] && cp www/extras4.js "$W/" || true
grep -q 'inicio.js' "$W/index.html"
sed -i 's#<script src="extras4.js"></script>#&<script src="extras5.js"></script>#' "$W/index.html"
[ -f www/extras5.js ] && cp www/extras5.js "$W/" || true
sed -i 's#<script src="extras5.js"></script>#&<script src="extras6.js"></script>#' "$W/index.html"
[ -f www/extras6.js ] && cp www/extras6.js "$W/" || true
sed -i 's#<script src="extras6.js"></script>#&<script src="extras7.js"></script>#' "$W/index.html"
[ -f www/extras7.js ] && cp www/extras7.js "$W/" || true
sed -i 's#<script src="extras4.js"></script>#&<script src="extras5.js"></script>#' "$W/index.html"
[ -f www/extras5.js ] && cp www/extras5.js "$W/" || true
sed -i 's#<script src="extras5.js"></script>#&<script src="extras6.js"></script>#' "$W/index.html"
[ -f www/extras6.js ] && cp www/extras6.js "$W/" || true
sed -i 's#<script src="extras6.js"></script>#&<script src="extras7.js"></script>#' "$W/index.html"
[ -f www/extras7.js ] && cp www/extras7.js "$W/" || true
# Firma fija: se crea una sola vez y se guarda cifrada en firma.enc
# Firma fija: se crea una sola vez y se guarda cifrada en firma.enc
[ ${#CLAVE} -ge 20 ] || { echo "Falta el secreto FIRMA o es muy corto"; exit 1; }
K="$HOME/firma.keystore"
if [ -f firma.enc ]; then
  openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -in firma.enc -out "$K" -pass env:CLAVE
else
  keytool -genkeypair -keystore "$K" -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=MRCASCADAS"
  openssl enc -aes-256-cbc -pbkdf2 -iter 600000 -salt -in "$K" -out firma.enc -pass env:CLAVE
  git config user.name "github-actions"
  git config user.email "github-actions@users.noreply.github.com"
  git add firma.enc
  git commit -m "Firma fija"
  git push
fi
cat >> android/app/build.gradle <<EOF

android {
  signingConfigs {
    debug {
      storeFile file("$K")
      storePassword "android"
      keyAlias "androiddebugkey"
      keyPassword "android"
    }
  }
}
EOF
echo "Firma fija aplicada"

# Numero de version nuevo en cada compilacion
sed -i -E "s/versionCode [0-9]+/versionCode ${GITHUB_RUN_NUMBER}/; s/versionName \"[^\"]*\"/versionName \"1.${GITHUB_RUN_NUMBER}\"/" android/app/build.gradle
grep -q "versionCode ${GITHUB_RUN_NUMBER}" android/app/build.gradle
echo "Version 1.${GITHUB_RUN_NUMBER}"
