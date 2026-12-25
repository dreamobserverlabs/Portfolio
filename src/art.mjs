/** Logodaki dağ: ışık alan sol yüz, gölgeli sağ yüz ve aradaki parlak kesit. */
const peak = (x, y, w, [lit, inner, shade], base = 760) =>
  `<path fill="${shade}" d="M${x} ${y}L${x + w} ${base}H${x}Z"/><path fill="${lit}" d="M${x} ${y}L${x - w * 0.86} ${base}H${x}Z"/><path fill="${inner}" d="M${x} ${y}L${x - w * 0.3} ${y + (base - y) * 0.52}L${x} ${base}Z"/>`;
const star = (x, y, r) => `<path fill="#E5A00D" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z"/>`;
const near = ['#205380', '#2A6496', '#0D2942'], mid = ['#184368', '#1E4E78', '#0C2338'], far = ['#123450', '#143B5B', '#0C2A42'];

export const scene = `<svg class="scene" viewBox="0 0 1440 760" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
${[[840, 90, 2.5], [905, 210, 2], [980, 60, 2], [1330, 80, 2.5], [1400, 230, 2], [1240, 250, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E5A00D"/>`).join('')}
${star(1345, 160, 20)}${star(885, 140, 11)}
<path fill="#E5A00D" transform="translate(858 -14) scale(1.32)" d="M252 98C170 102 125 170 160 270C190 350 280 345 375 240C290 270 215 220 225 150C230 125 240 105 252 98Z"/>
${peak(980, 470, 330, far)}${peak(1370, 440, 330, far)}${peak(640, 560, 340, far)}${peak(210, 580, 380, far)}
${peak(1194, 283, 370, near)}${peak(860, 540, 270, mid)}${peak(1500, 470, 260, mid)}${peak(430, 640, 260, mid)}${peak(-30, 610, 300, mid)}</svg>`;
