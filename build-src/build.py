# 원본 page.html(받은 파일 그대로)을 PWA용 index.html로 만들어요.
#  - Tailwind CDN 대신 미리 만든 CSS를 넣어 인터넷 없이도 모양이 그대로 나오게
#  - 매니페스트·아이콘·service worker·플레이 시간 제한(playtime.js)·저장 버전·눈 지킴이 추가
# 실행: (처음 한 번 npm i -D tailwindcss@3) 후 python3 build-src/build.py
import os, subprocess
d = os.path.dirname(os.path.abspath(__file__))
r = lambda f: open(os.path.join(d, f), encoding='utf-8').read()
css = subprocess.run(['npx', 'tailwindcss', '-c', os.path.join(d, 'tailwind.config.js'),
                      '-i', os.path.join(d, 'tailwind.in.css'), '--minify'],
                     capture_output=True, text=True, check=True).stdout
p = r('page.html')
cdn = '<script src="https://cdn.tailwindcss.com"></script>'
assert cdn in p
head = r('head.html').replace('/*@@TAILWIND@@*/', css.strip())
p = p.replace(cdn, head.strip())
i = p.rfind('</body>')
p = p[:i] + r('tail.html') + r('eyecare.html') + p[i:]
open(os.path.join(d, '..', 'index.html'), 'w', encoding='utf-8').write(p)
print(len(p))
