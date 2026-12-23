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
                  // Nova se queda en negro con .m3u8: a Nova se le manda el canal en .ts
                  String u = url;
                  if (app.equals("org.courville.nova") && u.contains("/live/") && u.endsWith(".m3u8")) {
                    u = u.substring(0, u.length() - 5) + ".ts";
                  }
                  i.setDataAndType(Uri.parse(u), "video/*");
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
sed -i 's#<script src="extras7.js"></script>#&<script src="extras8.js"></script>#' "$W/index.html"
[ -f www/extras8.js ] && cp www/extras8.js "$W/" || true
sed -i 's#<script src="extras8.js"></script>#&<script src="extras9.js"></script>#' "$W/index.html"
[ -f www/extras9.js ] && cp www/extras9.js "$W/" || true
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
# Buscar hablando
python3 - "$J" <<'PY'
import sys
p = sys.argv[1]
s = open(p, encoding="utf-8").read()
voz = '''super.onCreate(state);
    getBridge().getWebView().addJavascriptInterface(new Object() {
      @JavascriptInterface
      public void hablar() {
        runOnUiThread(() -> {
          try {
            Intent v = new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            v.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            v.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, "es-MX");
            startActivityForResult(v, 7701);
          } catch (Exception e) {
            aviso("Este aparato no tiene dictado por voz.");
          }
        });
      }
    }, "MrcVoz");
'''
res = '''@Override
  protected void onActivityResult(int codigo, int resultado, Intent datos) {
    super.onActivityResult(codigo, resultado, datos);
    if (codigo != 7701 || resultado != RESULT_OK || datos == null) return;
    java.util.ArrayList<String> r = datos.getStringArrayListExtra(android.speech.RecognizerIntent.EXTRA_RESULTS);
    if (r == null || r.isEmpty()) return;
    getBridge().getWebView().evaluateJavascript("window.mrcVoz&&window.mrcVoz(" + org.json.JSONObject.quote(r.get(0)) + ")", null);
  }

  // Control remoto'''
assert "super.onCreate(state);" in s and "// Control remoto" in s
s = s.replace("super.onCreate(state);", voz, 1).replace("// Control remoto", res, 1)
open(p, "w", encoding="utf-8").write(s)
PY
sed -i 's#<script src="extras9.js"></script>#&<script src="extras10.js"></script>#' "$W/index.html"
cp www/extras10.js "$W/"
grep -q 'extras10.js' "$W/index.html"
# Seguir donde quedo
python3 - "$J" <<'PY'
import sys
p = sys.argv[1]
s = open(p, encoding="utf-8").read()
metodos = '''private void abrirYRecordar(Intent i, String url, String app) {
    android.content.SharedPreferences g = getSharedPreferences("mrcpos", 0);
    long ms = g.getLong(url, 0);
    if (ms > 0) {
      if (app.equals("com.brouken.player")) i.putExtra("position", (int) ms);
      else i.putExtra("position", ms);
    }
    i.putExtra("return_result", true);
    g.edit().putString("_ultima", url).apply();
    startActivityForResult(i, 7702);
  }

  private void guardarPos(Intent d) {
    if (d == null || d.getExtras() == null) return;
    android.content.SharedPreferences g = getSharedPreferences("mrcpos", 0);
    String url = g.getString("_ultima", "");
    Object pos = d.getExtras().get("position");
    if (pos == null) pos = d.getExtras().get("extra_position");
    Object dur = d.getExtras().get("duration");
    if (dur == null) dur = d.getExtras().get("extra_duration");
    long ms = pos instanceof Number ? ((Number) pos).longValue() : 0;
    long total = dur instanceof Number ? ((Number) dur).longValue() : 0;
    if ("playback_completion".equals(d.getStringExtra("end_by"))) g.edit().remove(url).apply();
    else if (ms > 10000 && total > 600000) g.edit().putLong(url, ms).apply();
  }

  private void aviso(String texto)'''
assert s.count("startActivity(i);") == 1 and "if (codigo != 7701" in s
s = s.replace("startActivity(i);", "abrirYRecordar(i, url, app);", 1)
s = s.replace("private void aviso(String texto)", metodos, 1)
s = s.replace("if (codigo != 7701", "if (codigo == 7702) { guardarPos(datos); return; }" + chr(10) + "    if (codigo != 7701", 1)
open(p, "w", encoding="utf-8").write(s)
PY
grep -q 'abrirYRecordar(i, url, app)' "$J"
# Arreglo: guardar el minuto aunque no venga la duracion
sed -i 's#ms > 10000 && total > 600000#ms > 10000 \&\& (total == 0 || total > 600000) \&\& !url.contains("/live/")#' "$J"
grep -q 'total == 0' "$J"
# Ordenar Listas y ajustes
sed -i 's#<script src="extras10.js"></script>#&<script src="extras11.js"></script>#' "$W/index.html"
cp www/extras11.js "$W/"
grep -q 'extras11.js' "$W/index.html"

# Cascadito Rescate
# Paciencia: durante el rescate cada intento espera 20 segundos
sed -i 's#P.tm=setTimeout(nx,10000)#P.tm=setTimeout(nx,window.MRC_rescate?20000:10000)#' "$W/index.html"
grep -q 'MRC_rescate?20000' "$W/index.html"
# Que la reconexion no corte la espera ni borre el aviso
sed -i 's#tok===P.tok\&\&v.readyState<3#&\&\&document.getElementById("pm").textContent.indexOf("No se pudo")!==0#' "$W/index.html"
sed -i 's#start()}},12000)#start()}},window.MRC_rescate?25000:12000)#' "$W/index.html"
grep -q 'indexOf("No se pudo")!==0' "$W/index.html"
grep -q 'MRC_rescate?25000' "$W/index.html"
sed -i 's#function start(){var x=P.list\[P.i\];#window.MRC_go=function(){start()};&#' "$W/index.html"
sed -i "s#u=urlOf(x),isH=#u=(window.MRC_alt\&\&window.MRC_alt(x))||urlOf(x),isH=#" "$W/index.html"
sed -i 's#if(v.readyState>=2&&!v.paused&&v.currentTime>0)return;#if(window.MRC_rescate)return;&#' "$W/extras3.js"
sed -i 's#<script src="extras11.js"></script>#&<script src="extras12.js"></script>#' "$W/index.html"
cp www/extras12.js "$W/"
grep -q 'MRC_go=function' "$W/index.html"
grep -q 'MRC_alt(x))||urlOf' "$W/index.html"
grep -q 'extras12.js' "$W/index.html"
grep -q 'MRC_rescate)return' "$W/extras3.js"

# Navidad
sed -i 's#<script src="extras12.js"></script>#&<script src="extras13.js"></script>#' "$W/index.html"
cp www/extras13.js "$W/"
grep -q 'extras13.js' "$W/index.html"

# Entrada sencilla (nombre, usuario y contraseña); el servidor viene del secreto SERVIDOR
if [ -z "$SERVIDOR" ]; then echo "Falta el secreto SERVIDOR en GitHub"; exit 1; fi
sed -i 's#<script src="extras13.js"></script>#&<script src="extras14.js"></script>#' "$W/index.html"
cp www/extras14.js "$W/"
SRV_ESC=$(printf '%s' "$SERVIDOR" | sed 's#[&|\\]#\\&#g')
sed -i "s|__SERVIDOR__|$SRV_ESC|" "$W/extras14.js"
grep -q 'extras14.js' "$W/index.html"
! grep -q '__SERVIDOR__' "$W/extras14.js"

# Clave TMDB opcional: si existe el secreto TMDB, la app la pone sola en cada aparato
SRV_T=$(printf '%s' "$TMDB" | sed 's#[&|\\]#\\&#g')
sed -i "s|__TMDB__|$SRV_T|" "$W/extras14.js"
! grep -q '__TMDB__' "$W/extras14.js"

# Inicio compacto para tele (extras15.js)
sed -i 's#<script src="extras14.js"></script>#&<script src="extras15.js"></script>#' "$W/index.html"
cp www/extras15.js "$W/"
grep -q 'extras15.js' "$W/index.html"

# Segunda lista (opcional): si existe el secreto SERVIDOR2, la entrada sencilla tambien la prueba
SRV2=$(printf '%s' "$SERVIDOR2" | sed 's#[&|\\]#\\&#g')
sed -i "s|__SERVIDOR2__|$SRV2|" "$W/extras14.js"
! grep -q '__SERVIDOR2__' "$W/extras14.js"
