from pathlib import Path
import json,re,collections
root=Path('nextjs')
p=root/'lib/data/products.ts'
s=p.read_text(encoding='utf8');products,_=json.JSONDecoder().raw_decode(s.split(' = ',1)[1].lstrip())
sources={}
for file in Path('.').glob('supplier-*.json'):
 for item in json.loads(file.read_text(encoding='utf-8-sig'))['products']:sources[str(item['id'])]=item
names={'natural-soap':'Cleansers & Washes','shampoo-bars':'Hair & Scalp Care','body-mist':'Fragrance & Accessories','bath-bombs':'Sets & Bundles','natural-deodorant':'Deodorant','body-lotion':'Skin & Body Care'}
report={'matched':0,'unconfirmed':[],'products':len(products),'removed_template_fields':True}
for product in products:
 source=sources.get(product['id'])
 if source:
  report['matched']+=1
  product['title']=source['title']
  product['variants']=[{'id':str(v['id']),'title':'Standard' if v['title']=='Default Title' else v['title'],'price':round(float(v['price'])*100),'available':True} for v in source['variants'] if float(v['price'])>0]
  if product['variants']:product['price']=min(v['price'] for v in product['variants'])
  product['sku']=next((v.get('sku') for v in source['variants'] if v.get('sku')),product['sku'])
 else:
  report['unconfirmed'].append({'id':product['id'],'title':product['title'],'note':'Original catalog title and price retained; unsupported option details removed.'})
  product['variants']=[{'id':product['id']+'-standard','title':'Standard','price':product['price'],'available':True}]
 product['materials']=[]
 product['specs']={}
 title=product['title'].lower();kind=(source or {}).get('product_type','').lower()
 if kind in ['bracelets','necklaces','charms','kitchen','candles'] or any(w in title for w in ['gift card','body brush','body tool','soap tray','scalp tool','tube key']) and not any(w in title for w in ['duo',' + ','set']):cat='body-mist'
 elif any(w in title for w in ['duo','trio','kit','essentials','complete set',' + ']) or kind=='sets':cat='bath-bombs'
 elif 'deodorant' in title:cat='natural-deodorant'
 elif kind in ['hair','scalp'] or any(w in title for w in ['shampoo','conditioner','rosemary','scalp','hair']):cat='shampoo-bars'
 elif any(w in title for w in ['fragrance','parfum','eucalyptus water','scent']):cat='body-mist'
 elif any(w in title for w in ['wash','cleanser','cleanse','scrub','wipe','exfoliant bar','exfoliator']):cat='natural-soap'
 else:cat='body-lotion'
 product['categorySlug']=cat;product['category']=names[cat]
p.write_text('import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = '+json.dumps(products,ensure_ascii=False,indent=2)+';\n\nexport const allProducts = products;\n',encoding='utf-8')
report['variants']=sum(len(p['variants']) for p in products)
report['categories']=dict(collections.Counter(p['category'] for p in products))
Path('catalog-verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=True))
p=root/'config/site.ts';s=p.read_text(encoding='utf8')
start=s.index('export const categories =');end=s.index('export const navLinks =')
descriptions=['Body washes, hand washes, cleansers, and exfoliating care','Shampoo, conditioner, and scalp treatments','Personal fragrance, accessories, and thoughtful extras','Product pairings, travel kits, and care collections','Deodorant products for your daily routine','Lotions, creams, oils, serums, and skin care']
categories=[dict(id=key,slug=key,name=name,description=desc) for (key,name),desc in zip(names.items(),descriptions)]
s=s[:start]+'export const categories = '+json.dumps(categories,indent=2)+';\n\n'+s[end:]
s=s.replace('label: "Soap"','label: "Cleansers"').replace('label: "Hair Bars"','label: "Hair Care"').replace('label: "Body Mist"','label: "Fragrance"').replace('label: "Bath Bombs"','label: "Sets"')
s=s.replace('Natural Body Care & Bath Products','Body Care, Skincare & Everyday Essentials').replace('Botanical body care made with plant-based ingredients. Natural soap bars, shampoo bars, body mists, bath bombs, deodorants, and lotions.','Explore body care, hair care, skin care, fragrance, and curated sets from JOHN VARELIX LLC.')
p.write_text(s,encoding='utf8')
for file in ['app/page.tsx','app/about/page.tsx','app/layout.tsx','components/layout/Header.tsx']:
 p=root/file;s=p.read_text(encoding='utf8')
 s=s.replace('Ingredient lists on every product','Product details and selected care essentials').replace('Full lists on every product','Questions? Ask our support team').replace('Ingredient transparency','Product support')
 s=s.replace('Soap bars, shampoo bars, body mists, bath bombs, deodorants, and lotions. Ingredient lists on every product page.','Explore cleansers, hair care, skin care, deodorants, fragrance, and curated sets. Find an everyday routine that works for you.')
 s=s.replace('Natural Body Care & Bath Products','Body Care, Skincare & Everyday Essentials')
 s=s.replace('Botanical body care made with plant-based ingredients. Natural soap bars, shampoo bars, body mists, bath bombs, deodorants, and lotions.','Explore body care, hair care, skin care, fragrance, and curated sets from JOHN VARELIX LLC.')
 s=s.replace('Every product page lists the materials used. No vague claims about &quot;natural&quot; or &quot;clean&quot; — the ingredient list is right there. You decide what works for your skin.','Browse the product details, compare your options, and contact our support team if you need current ingredient or packaging information.')
 s=s.replace('We do not make vague claims about being &quot;natural&quot; or &quot;clean.&quot; Every product page lists the materials used. You read the ingredient list and decide what works for your skin. That is the extent of our brand story.','We believe in clear product information. Check the current product label for ingredients and contact our support team with any questions before choosing a product.')
 s=s.replace('We organize products into six clear categories — soap bars, shampoo bars, body mists, bath bombs, deodorants, and lotions','We organize products into six clear categories — cleansers, hair care, fragrance and accessories, sets, deodorant, and skin care')
 s=s.replace('{heroProduct?.materials.slice(0, 3).join(", ") || "Shea Butter, Essential Oils, Glycerin"}','{heroProduct?.category}').replace('>Materials</dt>','>Category</dt>')
 p.write_text(s,encoding='utf8')
