from build import D, OUT, read, uri, fonts
from html import escape
import json,re
BASE='https://gleb-kovalev-cafe-sites.vercel.app/'
works=[
('forge','FORGE','Строительная компания','Многостраничный сайт','С первого экрана можно перейти к услугам или сразу посмотреть построенные объекты. Для каждого направления сделал отдельную страницу.','builder-website-pink'),
('peregovorka','Переговорка','Кофейня','Сайт с меню','Вынес меню и маршрут на первый экран. Атмосферу кофейни передал через фотографии интерьера и контрастную типографику.','peregovorka-cafe'),
('drivepro','DrivePro','Автосервис','Лендинг с расчётом цены','Разделил два сценария. Можно сразу записаться на диагностику или сначала узнать примерную стоимость ремонта.','autoser'),
('chetverg','Четверг','Кафе-пекарня','Лендинг','Оставил на первом экране два главных действия для гостя — посмотреть меню и найти пекарню.','cafe-chetverg'),
('vkusnoe','Вкусное место','Городское кафе','Сайт с бронированием','Показал блюда крупным планом, а бронирование вынес в шапку, чтобы до него было легко добраться с телефона.','vkusnoe-mesto-cafe')]
arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 20 20 4M5 4h15v15"/></svg>'
ext='target="_blank" rel="noopener"'
def live(domain):return 'https://'+domain+'.vercel.app/'
def selector(name):
 return f'<div class="select" role="group" aria-label="Превью {name}"><button type="button" aria-pressed="true" data-view="screen">Компьютер</button><button type="button" aria-pressed="false" data-view="mobile">Телефон</button></div>'
