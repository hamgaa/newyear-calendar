// Сьогоднішня дата як рядок 'РРРР-ММ-ДД', наприклад '2026-12-20'.
// Щоб перевірити замки, тимчасово напиши дату вручну:
// export const TODAY = '2026-12-20';
const now = new Date();
const month = String(now.getMonth() + 1).padStart(2, '0');
const day = String(now.getDate()).padStart(2, '0');
export const TODAY = `${now.getFullYear()}-${month}-${day}`;