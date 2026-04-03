let deals = JSON.parse(localStorage.getItem("deals") || "[]");

function save() {
  localStorage.setItem("deals", JSON.stringify(deals));
}

function addDeal() {
  const deal = {
    id: Date.now(),
    name: document.getElementById("name").value,
    role: document.getElementById("role").value,
    stage: document.getElementById("stage").value,
    lastInteraction: document.getElementById("lastInteraction").value,
    insight: document.getElementById("insight").value,
    nextAction: document.getElementById("nextAction").value,
    date: new Date().toISOString()
  };

  deals.unshift(deal);
  save();
  render();
}

function daysSince(date) {
  const diff = (Date.now() - new Date(date)) / (1000 * 60 * 60 * 24);
  return Math.floor(diff);
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  deals.forEach(d => {
    const days = daysSince(d.date);
    const urgent = days >= 2 ? "urgent" : "";

    list.innerHTML += `
      <div class="card ${urgent}">
        <h3>${d.name}</h3>
        <div class="meta">${d.role} • ${d.stage} • ${days}d ago</div>
        <p><strong>Last:</strong> ${d.lastInteraction}</p>
        <p><strong>Insight:</strong> ${d.insight}</p>
        <p><strong>Next:</strong> ${d.nextAction}</p>
      </div>
    `;
  });
}

render();
