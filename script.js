/*========Dark Mode=========*/
function toggleDark() {
  document.body.classList.toggle("dark");
}
/*============ADS==============*/
function closeAd() {
  document.getElementById("ad-banner").style.display = "none";
}
/*==============SearchBar==============*/
function searchDoctor() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".doctor-card");

    cards.forEach(card => {
        let name = card.querySelector(".doctor-name").textContent.toLowerCase();
        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
/*
function addDoctor() {
  let name = document.getElementById("doctorName").value.trim();
  let address = document.getElementById("doctorAddress").value.trim();
  let phone = document.getElementById("doctorPhone").value.trim();

  if (name === "" || address === "" || phone === "") {
    alert("من فضلك املأ جميع البيانات");
    return;
  }

  // إنشاء الكارت الجديد
  let card = `
    <div class="doctor-card">
      <img src="images/doctor (1).png">
      <h2 class="doctor-name">${name}</h2>
      <p>العنوان: ${address}</p>
      <p>للتواصل: ${phone}</p>
      <img src="images/graph.png">
    </div>
  `;

  // إضافته داخل الـ div
  document.getElementById("cardsContainer").innerHTML += card;

  // تفريغ الفورم
  document.getElementById("doctorName").value = "";
  document.getElementById("doctorAddress").value = "";
  document.getElementById("doctorPhone").value = "";
}*/



// تحميل الدكاترة من LocalStorage أول ما الصفحة تفتح
document.addEventListener("DOMContentLoaded", loadDoctors);

// إضافة دكتور جديد
function addDoctor() {
  let name = document.getElementById("doctorName").value.trim();
  let address = document.getElementById("doctorAddress").value.trim();
  let phone = document.getElementById("doctorPhone").value.trim();

  if (name === "" || address === "" || phone === "") {
    alert("من فضلك املأ جميع البيانات");
    return;
  }

  // إنشاء كائن دكتور
  let doctor = {
    id: Date.now(), 
    name: name,
    address: address,
    phone: phone
  };

  // حفظ في LocalStorage
  let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
  doctors.push(doctor);
  localStorage.setItem("doctors", JSON.stringify(doctors));

  // عرضه على الصفحة
  displayDoctor(doctor);

  // مسح المدخلات
  document.getElementById("doctorName").value = "";
  document.getElementById("doctorAddress").value = "";
  document.getElementById("doctorPhone").value = "";
}


// عرض دكتور واحد على الصفحة
function displayDoctor(doctor) {
  let card = `
    <div class="doctor-card" id="doc-${doctor.id}">
      <img src="images/doctor (1).png">
      <h2 class="doctor-name">${doctor.name}</h2>
      <p>العنوان: ${doctor.address}</p>
      <p>للتواصل: ${doctor.phone}</p>
      <img src="images/graph.png">

      <button style="padding: 10px 20px; background: #750a0aff; color: white; border: none; border-radius: 8px; cursor: pointer;" class="delete-btn" onclick="deleteDoctor(${doctor.id})">Delete</button>
    </div>
  `;

  document.getElementById("cardsContainer").innerHTML += card;
}


// تحميل جميع الدكاترة عند فتح الصفحة
function loadDoctors() {
  let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
  doctors.forEach((d) => displayDoctor(d));
}



// حذف دكتور
function deleteDoctor(id) {
  // حذف من الصفحة
  document.getElementById("doc-" + id).remove();

  // حذف من LocalStorage
  let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
  let updated = doctors.filter(d => d.id !== id);
  localStorage.setItem("doctors", JSON.stringify(updated));
}
/*function toggleMenu() {
  document.querySelector("nav").classList.toggle("show");
}*/