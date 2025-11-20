// Инициализация счётчиков
if (!global.get('visitors')) {
    global.set('visitors', {
        total: 0,
        today: 0,
        lastVisitDate: null
    });
}

// Получаем текущую дату (без времени)
const today = new Date().toDateString();
let visitors = global.get('visitors');

// Если дата изменилась, сбросить today
if (visitors.lastVisitDate !== today) {
    visitors.today = 0;
    visitors.lastVisitDate = today;
}

// Проверяем, есть ли кука 'visited' (если нет — это новый посетитель)
const cookie = msg.req.cookies?.visited;
if (!cookie) {
    visitors.total += 1;
    visitors.today += 1;
    global.set('visitors', visitors);

    // Устанавливаем куку на 24 часа
    msg.res.cookie('visited', 'true', {
        maxAge: 24 * 60 * 60 * 1000, // 1 день
        httpOnly: true
    });
}

// Передаём данные в шаблон
msg.visitors = {
    today: visitors.today,
    total: visitors.total
};

return msg;