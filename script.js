const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.addEventListener("click", () => {
    modal.classList.add("active");
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

// Carregar tarefas salvas
document.querySelectorAll('input[type="checkbox"]').forEach(box => {

    const task = box.dataset.task;

    if (localStorage.getItem(task) === "true") {
        box.checked = true;
    }
});

// Sincronizar e salvar
document.querySelectorAll('input[type="checkbox"]').forEach(box => {

    box.addEventListener("change", () => {

        const task = box.dataset.task;
        const status = box.checked;

        localStorage.setItem(task, status);

        document
            .querySelectorAll(`input[data-task="${task}"]`)
            .forEach(item => {
                item.checked = status;
            });

    });

});
const toggleSidebar = document.getElementById("toggleSidebar");
const sidebar = document.querySelector(".sidebar");

toggleSidebar.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
});
const notificationBtn = document.getElementById("notificationBtn");
const notificationPanel = document.getElementById("notificationPanel");
const closeNotifications = document.getElementById("closeNotifications");

notificationBtn.addEventListener("click", () => {
    notificationPanel.classList.toggle("active");
});

closeNotifications.addEventListener("click", () => {
    notificationPanel.classList.remove("active");
});

document.addEventListener("click", (e) => {

    if(
        !notificationPanel.contains(e.target) &&
        !notificationBtn.contains(e.target)
    ){
        notificationPanel.classList.remove("active");
    }

});
const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");
const closeProfile = document.getElementById("closeProfile");

profileBtn.addEventListener("click", () => {
    profileMenu.classList.toggle("active");
});

closeProfile.addEventListener("click", () => {
    profileMenu.classList.remove("active");
});

document.addEventListener("click", (e) => {

    if(
        !profileMenu.contains(e.target) &&
        !profileBtn.contains(e.target)
    ){
        profileMenu.classList.remove("active");
    }

});
const openProfileModal =
document.getElementById("openProfileModal");

const profileModal =
document.getElementById("profileModal");

const closeProfileModal =
document.getElementById("closeProfileModal");

openProfileModal.addEventListener("click", (e) => {

    e.preventDefault();

    profileMenu.classList.remove("active");

    profileModal.classList.add("active");

});

closeProfileModal.addEventListener("click", () => {
    profileModal.classList.remove("active");
});

window.addEventListener("click", (e) => {

    if(e.target === profileModal){
        profileModal.classList.remove("active");
    }const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.addEventListener("click", () => {
    modal.classList.add("active");
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

// Carregar tarefas salvas
document.querySelectorAll('input[type="checkbox"]').forEach(box => {

    const task = box.dataset.task;

    if (localStorage.getItem(task) === "true") {
        box.checked = true;
    }
});

// Sincronizar e salvar
document.querySelectorAll('input[type="checkbox"]').forEach(box => {

    box.addEventListener("change", () => {

        const task = box.dataset.task;
        const status = box.checked;

        localStorage.setItem(task, status);

        document
            .querySelectorAll(`input[data-task="${task}"]`)
            .forEach(item => {
                item.checked = status;
            });

    });

});
const toggleSidebar = document.getElementById("toggleSidebar");
const sidebar = document.querySelector(".sidebar");

toggleSidebar.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
});
const notificationBtn = document.getElementById("notificationBtn");
const notificationPanel = document.getElementById("notificationPanel");
const closeNotifications = document.getElementById("closeNotifications");

notificationBtn.addEventListener("click", () => {
    notificationPanel.classList.toggle("active");
});

closeNotifications.addEventListener("click", () => {
    notificationPanel.classList.remove("active");
});

document.addEventListener("click", (e) => {

    if(
        !notificationPanel.contains(e.target) &&
        !notificationBtn.contains(e.target)
    ){
        notificationPanel.classList.remove("active");
    }

});
const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");
const closeProfile = document.getElementById("closeProfile");

profileBtn.addEventListener("click", () => {
    profileMenu.classList.toggle("active");
});

closeProfile.addEventListener("click", () => {
    profileMenu.classList.remove("active");
});

document.addEventListener("click", (e) => {

    if(
        !profileMenu.contains(e.target) &&
        !profileBtn.contains(e.target)
    ){
        profileMenu.classList.remove("active");
    }

});
const openProfileModal =
document.getElementById("openProfileModal");

const profileModal =
document.getElementById("profileModal");

const closeProfileModal =
document.getElementById("closeProfileModal");

openProfileModal.addEventListener("click", (e) => {

    e.preventDefault();

    profileMenu.classList.remove("active");

    profileModal.classList.add("active");

});

closeProfileModal.addEventListener("click", () => {
    profileModal.classList.remove("active");
});

window.addEventListener("click", (e) => {

    if(e.target === profileModal){
        profileModal.classList.remove("active");
    }

});
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");

    }else{

        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");

    }

});
});
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");

    }else{

        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");

    }

});
