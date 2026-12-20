"""Interaction checks shared by the local build and read-only production smoke test."""
import re


def check_stack(page, width, height):
    page.set_viewport_size(dict(width=width, height=height))
    page.evaluate("document.fonts.ready")
    page.wait_for_function("""() => {
        const grid = document.querySelector('.stack');
        return parseFloat(grid.style.getPropertyValue('--card-height')) === grid.firstElementChild.offsetHeight;
    }""")
    cards = page.locator('.stackcard')
    assert cards.locator('h3').all_text_contents() == ['FORGE', 'Переговорка', 'DrivePro']
    assert cards.locator('.tag').all_text_contents() == ['Концепт'] * 3
    page.evaluate("""async () => {
        const grid = document.querySelector('.stack');
        const top = grid.getBoundingClientRect().top + scrollY;
        const row = grid.firstElementChild.getBoundingClientRect().height + parseFloat(getComputedStyle(grid).rowGap);
        const frame = () => new Promise(requestAnimationFrame);
        scrollTo(0, top);
        await frame();
        scrollTo(0, top + row * 2 - innerHeight * .16);
        await frame();
        await frame();
        await Promise.all(document.querySelector('.mast').getAnimations().map(a => a.finished));
    }""")
    # Each project must be visibly painted above the previous one, with its own edge.
    regions = cards.evaluate_all("""cards => cards.map(c => {
        const r = c.getBoundingClientRect();
        return [r.top, r.bottom, c.contains(document.elementFromPoint(innerWidth / 2, r.top + 6))];
    })""")
    assert all(visible for _, _, visible in regions), (width, regions)
    for (top, bottom, _), (next_top, _, _) in zip(regions, regions[1:]):
        assert top < next_top < bottom, (width, regions)
    last = cards.last
    before = last.bounding_box()
    last.locator('[data-view=mobile]').click()
    page.wait_for_function("document.querySelector('.stackcard:last-child .mobile').naturalWidth > 0")
    assert last.locator('.mobile').is_visible()
    assert abs(before['y'] - last.bounding_box()['y']) < 2
    last.locator('[data-view=screen]').click()
    assert last.locator('.window').is_visible()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')


def check_features(page, base):
    page.goto(base + '/')
    assert not re.search(r'\b0[1-9]\b', page.inner_text('body'))
    assert page.locator('.steps li').count() == 4
    assert page.locator('.folds summary').count() == 6
    assert 'Это клиентские проекты?' not in page.inner_text('.folds')
    assert not page.locator('#gkc-form .gkf-note').count()
    page.locator('.audit-bar button').click()
    assert page.inner_text('#helper-heading') == 'Бесплатный разбор сайта'
    assert 'Три рекомендации' not in page.inner_text('#helper')
    assert page.is_visible('#audit-contact')
    page.keyboard.press('Escape')

    page.locator('[data-mode=bot]').click()
    chat = page.locator('#bot-example')
    assert 'стоматологу' in page.inner_text('#play-heading')
    for choice in ['Осмотр', '11:00', 'Выбрать заново', 'Чистка зубов', '14:30', 'Подтвердить']:
        chat.get_by_role('button', name=choice, exact=True).click()
    result = chat.locator('.booking-result').inner_text()
    for word in ['Чистка зубов', '14:30', 'CRM', 'Владелец клиники', 'Telegram']:
        assert word in result, result
    assert '11:00' not in result
    chat.locator('.soft-button').click()
    assert not chat.locator('.booking-result').count()

    page.locator('[data-mode=auto]').click()
    flow = page.locator('#flow')
    flow.locator('input').first.fill('7')
    flow.locator('.cta').click()
    assert flow.locator('.stock-row b').all_text_contents() == ['3 кг', '18 л']
    flow.locator('.soft-button').click()
    assert flow.locator('input').first.input_value() == '7'
    for field in flow.locator('input').all():
        field.fill('250')
    flow.locator('.cta').click()
    assert 'Запасов хватает' in flow.inner_text() and not flow.locator('.cta').count()
    flow.locator('.soft-button').click()
    flow.locator('input').last.fill('55')
    flow.locator('.cta').click()
    flow.get_by_role('button', name='Согласовать').click()
    assert 'Задача для закупщика' in flow.inner_text()
    assert flow.locator('.stock-row b').all_text_contents() == ['145 шт.']
    flow.locator('.soft-button').click()
    assert flow.locator('input').first.input_value() == '4'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
