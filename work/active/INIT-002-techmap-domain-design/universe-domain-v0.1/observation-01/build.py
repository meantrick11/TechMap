from pathlib import Path
import json
BASE=Path(__file__).resolve().parent
data=json.loads((BASE/'../round-03/structure.json').read_text(encoding='utf-8'))
t=(BASE/'review.template.html').read_text(encoding='utf-8').replace('__DATA__',json.dumps(data,ensure_ascii=False).replace('<','\\u003c')).replace('__BASE__',(BASE/'../round-03/spatial-core.cjs').read_text(encoding='utf-8')).replace('__CORE__',(BASE/'observation-core.cjs').read_text(encoding='utf-8'))
(BASE/'review.html').write_text(t,encoding='utf-8',newline='\n')
print('PASS：生成独立观察验证页，未写入历史数据或原型。')
