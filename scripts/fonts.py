from fontTools import subset
from pathlib import Path
p=Path('node_modules/@fontsource/noto-serif-sc/files/noto-serif-sc-chinese-simplified-900-normal.woff2')
text=''.join(i.read_text() for i in Path('src').glob('*.ts*'))
opt=subset.Options();opt.flavor='woff2'
font=subset.load_font(p,opt)
obj=subset.Subsetter(options=opt);obj.populate(text=text);obj.subset(font)
subset.save_font(font,'public/fonts/title.woff2',opt)
