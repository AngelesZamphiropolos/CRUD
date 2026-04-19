// ---------- PRINCIPAL DEL FRONTEND -----------

document.addEventListener("click", async (event) => {

  // ---------- LIKE ----------
  const voteBtn = event.target.closest(".vote-btn");
  if (voteBtn) {
    const id = voteBtn.dataset.id;

    const res = await fetch(`/topics/${id}/vote`, { method: "POST" });
    if (!res.ok) return alert("Error al votar");

    const li = voteBtn.closest("li");
    const votesSpan = li.querySelector(".votes");
    votesSpan.textContent = Number(votesSpan.textContent) + 1;

    OrdenarVotos();
    return;
  }

  // ---------- UNLIKE ----------
  const unvoteBtn = event.target.closest(".unvote-btn");
  if (unvoteBtn) {
    const id = unvoteBtn.dataset.id;

    const li = unvoteBtn.closest("li");
    const votesSpan = li.querySelector(".votes");
    const currentVotes = Number(votesSpan.textContent);

    if (currentVotes === 0) return;

    const res = await fetch(`/topics/${id}/unvote`, { method: "POST" });
    if (!res.ok) return alert("Error al quitar voto");

    votesSpan.textContent = currentVotes - 1;
    OrdenarVotos();
    return;
  }

  // ---------- DELETE ----------
  const deleteBtn = event.target.closest(".delete-btn");
  if (deleteBtn) {
    const id = deleteBtn.dataset.id;

    if (!confirm("¿Eliminar este topic?")) return;

    const res = await fetch(`/topics/${id}/delete`, { method: "POST" });
    if (!res.ok) return alert("Error al eliminar");

    deleteBtn.closest("li").remove();
    return;
  }

  // ---------- EDIT ----------
  const editBtn = event.target.closest(".edit-btn");
  if (editBtn) {
    const li = editBtn.closest("li");
    const titleElement = li.querySelector(".topic-title");

    const input = document.createElement("input");
    input.type = "text";
    input.value = titleElement.textContent.trim();
    input.className = "border px-2 py-1 rounded w-full";

    titleElement.replaceWith(input);

    editBtn.textContent = "💾";
    editBtn.classList.remove("edit-btn");
    editBtn.classList.add("save-btn");
    return;
  }

  // ---------- SAVE ----------
  const saveBtn = event.target.closest(".save-btn");
  if (saveBtn) {
    const li = saveBtn.closest("li");
    const id = li.dataset.id;

    const input = li.querySelector("input");
    const newTitle = input.value.trim();

    if (!newTitle) {
      alert("El título no puede estar vacío");
      return;
    }

    const res = await fetch(`/topics/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle })
    });

    if (!res.ok) {
      alert("Error al actualizar");
      return;
    }

    const titleElement = document.createElement("p");
    titleElement.className =
      "topic-title font-display text-2xl tracking-[0.08em] uppercase text-cacao";
    titleElement.textContent = newTitle;

    input.replaceWith(titleElement);

    saveBtn.innerHTML = '<span class="text-3xl leading-none block">✏️</span>';
    saveBtn.classList.remove("save-btn");
    saveBtn.classList.add("edit-btn");
    return;
  }
});

// ---------- ordenar votos ----------
function OrdenarVotos() {
  const ul = document.querySelector("ul");
  const items = Array.from(ul.children);

  items.sort((a, b) => {
    const votesA = Number(a.querySelector(".votes").textContent);
    const votesB = Number(b.querySelector(".votes").textContent);
    return votesB - votesA;
  });

  items.forEach(item => ul.appendChild(item));
}
