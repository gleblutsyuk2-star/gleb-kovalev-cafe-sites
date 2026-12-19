from pathlib import Path
import base64, json,sys
D=Path(__file__).parent.resolve()
OUT=D.parent/'dist'
def read(p): return (D/p).read_text('utf-8')
def uri(p,mime='image/webp'):return 'data:'+mime+';base64,'+base64.b64encode((D/p).read_bytes()).decode()
fonts=''
for name,family,wt in [('unbounded','Unbounded','600 800'),('golos-text','Golos Text','400 700')]:
 fonts+='/*'+read('fonts/'+name+'-OFL.txt')+'*/\n'
 for lang,ran in [('cyrillic','U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'),('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD')]:
  data=uri('fonts/'+name+'-'+lang+'-wght-normal.woff2','font/woff2')
  fonts+="@font-face{font-family:'"+family+"';font-style:normal;font-weight:"+wt+";font-display:swap;src:url("+data+") format('woff2');unicode-range:"+ran+"}\n"
