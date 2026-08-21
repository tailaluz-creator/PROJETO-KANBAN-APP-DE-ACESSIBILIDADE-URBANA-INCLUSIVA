export function showProfile(user, toast) {
  if (!user) return;
  const data = {
    visual: "Visual", auditiva: "Auditiva", "fisico-motora": "Físico-motora",
    intelectual: "Intelectual", multipla: "Múltipla"
  };
  const message = `Perfil: ${user.name} • ${user.email} • Necessidade: ${data[user.disability] || "Não informada"}`;
  toast(message);
}
