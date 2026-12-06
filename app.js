var providers = [
  {
    id: 1,
    name: "Ustad Tariq Mahmood",
    category: "Home Services",
    service: "Master Electrician & UPS Setup",
    area: "DHA",
    rating: "4.9",
    experience: "8 Years",
    price: "Rs. 800 - 2,500",
    verified: true,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80",
    bio: "Certified residential electrician specializing in wiring, UPS installation, and circuit breaker repairs."
  },
  {
    id: 2,
    name: "Dr. Hina Salman",
    category: "Health",
    service: "Home General Physician",
    area: "Clifton",
    rating: "4.8",
    experience: "6 Years",
    price: "Rs. 2,000 - 3,500",
    verified: true,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80",
    bio: "Experienced MBBS doctor available for home checkups, vitals monitoring, and elderly patient care."
  },
  {
    id: 3,
    name: "Rabia Aslam",
    category: "Education",
    service: "O/A Levels Math & Physics Tutor",
    area: "Gulshan-e-Iqbal",
    rating: "4.7",
    experience: "5 Years",
    price: "Rs. 1,500 / hr",
    verified: true,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
    bio: "Focused exam preparation with past paper practice and weekly progress reports for students."
  },
  {
    id: 4,
    name: "Kamran AC Services",
    category: "Home Services",
    service: "Split & Inverter AC Repair",
    area: "North Nazimabad",
    rating: "4.6",
    experience: "10 Years",
    price: "Rs. 1,200 - 4,000",
    verified: true,
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=500&auto=format&fit=crop&q=80",
    bio: "Complete AC gas refilling, master servicing, and PCB repair right at your doorstep."
  },
  {
    id: 5,
    name: "Zainab PayAssist",
    category: "Bills & Top-ups",
    service: "Utility Bills & Tax Help",
    area: "PECHS",
    rating: "4.9",
    experience: "4 Years",
    price: "Rs. 300 - 1,000",
    verified: true,
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=80",
    bio: "Doorstep collection and verified digital payment receipts for electricity, gas, and internet bills."
  },
  {
    id: 6,
    name: "Nurse Saima Bibi",
    category: "Health",
    service: "Home Nursing & Post-Op Care",
    area: "Gulshan-e-Iqbal",
    rating: "4.8",
    experience: "7 Years",
    price: "Rs. 1,800 / shift",
    verified: false,
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=500&auto=format&fit=crop&q=80",
    bio: "Trained nursing care for injections, wound dressing, and post-surgery recovery at home."
  }
];

var savedBookings = JSON.parse(localStorage.getItem("sahulat_bookings")) || [];

function renderProviders(list) {
  var grid = document.getElementById("providerGrid");
  var html = "";

  if (list.length === 0) {
    grid.innerHTML = "<p>No providers match your selected search or filters.</p>";
    return;
  }

  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    var badge = "";
    if (p.verified === true) {
      badge = '<span class="verified-badge">✓ Verified</span>';
    }

    html += `
      <div class="card">
        <img src="${p.image}" alt="${p.service}">
        <div class="card-body">
          <div class="card-top">
            <h3>${p.name}</h3>
            ${badge}
          </div>
          <p class="service-name">${p.service}</p>
          <p class="card-info"><strong>Category:</strong> ${p.category}</p>
          <p class="card-info"><strong>Area:</strong> ${p.area} | ⭐ ${p.rating}</p>
          <div class="price-tag">${p.price}</div>
          <div class="card-buttons">
            <button class="btn-secondary" onclick="openProfile(${p.id})">View Profile</button>
            <button class="btn-primary" onclick="openBookingModal(${p.id})">Book Now</button>
          </div>
        </div>
      </div>
    `;
  }

  grid.innerHTML = html;
}

function filterProviders() {
  var searchText = document.getElementById("searchInput").value.toLowerCase();
  var selectedCat = document.getElementById("catDropdown").value;
  var selectedArea = document.getElementById("areaDropdown").value;
  var filteredList = [];

  for (var i = 0; i < providers.length; i++) {
    var p = providers[i];
    var matchCat = (selectedCat === "All" || p.category === selectedCat);
    var matchArea = (selectedArea === "All" || p.area === selectedArea);
    
    var nameLow = p.name.toLowerCase();
    var serviceLow = p.service.toLowerCase();
    var areaLow = p.area.toLowerCase();
    var matchSearch = (nameLow.indexOf(searchText) !== -1 || serviceLow.indexOf(searchText) !== -1 || areaLow.indexOf(searchText) !== -1);

    if (matchCat && matchArea && matchSearch) {
      filteredList.push(p);
    }
  }

  renderProviders(filteredList);
}

function filterByCategory(categoryName) {
  document.getElementById("catDropdown").value = categoryName;
  filterProviders();
  document.getElementById("providers").scrollIntoView({ behavior: "smooth" });
}

function openProfile(providerId) {
  var selectedProvider = null;
  for (var i = 0; i < providers.length; i++) {
    if (providers[i].id === providerId) {
      selectedProvider = providers[i];
      break;
    }
  }

  if (selectedProvider !== null) {
    var badge = selectedProvider.verified ? '<span class="verified-badge">✓ Verified</span>' : '';
    var content = `
      <img src="${selectedProvider.image}" alt="${selectedProvider.service}" style="width:100%; height:180px; object-fit:cover; border-radius:8px; margin-bottom:15px;">
      <div class="card-top">
        <h2 style="color:#0F2A4A;">${selectedProvider.name}</h2>
        ${badge}
      </div>
      <p class="service-name">${selectedProvider.service}</p>
      <p style="margin-bottom:12px; font-size:14px;">${selectedProvider.bio}</p>
      <p class="card-info"><strong>Experience:</strong> ${selectedProvider.experience}</p>
      <p class="card-info"><strong>Area Covered:</strong> ${selectedProvider.area}</p>
      <p class="card-info"><strong>Rating:</strong> ⭐ ${selectedProvider.rating} / 5.0</p>
      <div class="price-tag" style="font-size:17px;">Charges: ${selectedProvider.price}</div>
      <button class="btn-primary full-btn" onclick="closeModal('profileModal'); openBookingModal(${selectedProvider.id});">Book This Provider</button>
    `;
    document.getElementById("profileContent").innerHTML = content;
    document.getElementById("profileModal").classList.remove("hidden");
  }
}

function openBookingModal(providerId) {
  var selectedProvider = null;
  for (var i = 0; i < providers.length; i++) {
    if (providers[i].id === providerId) {
      selectedProvider = providers[i];
      break;
    }
  }

  if (selectedProvider !== null) {
    document.getElementById("bookingForm").reset();
    clearErrors();
    document.getElementById("confirmBanner").classList.add("hidden");

    document.getElementById("hiddenProviderName").value = selectedProvider.name;
    document.getElementById("hiddenServiceName").value = selectedProvider.service;
    document.getElementById("modalProviderInfo").innerHTML = "Provider: " + selectedProvider.name + " (" + selectedProvider.service + ")";

    document.getElementById("bookingModal").classList.remove("hidden");
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add("hidden");
}

function clearErrors() {
  document.getElementById("errName").innerHTML = "";
  document.getElementById("errPhone").innerHTML = "";
  document.getElementById("errArea").innerHTML = "";
  document.getElementById("errDate").innerHTML = "";
  document.getElementById("errSlot").innerHTML = "";
}

function submitBooking(event) {
  event.preventDefault();
  clearErrors();

  var name = document.getElementById("custName").value.trim();
  var phone = document.getElementById("custPhone").value.trim();
  var area = document.getElementById("custArea").value;
  var date = document.getElementById("bookDate").value;
  var slot = document.getElementById("bookSlot").value;
  var notes = document.getElementById("bookNotes").value.trim();

  var isValid = true;

  if (name === "" || name.length < 3) {
    document.getElementById("errName").innerHTML = "Please enter your valid full name.";
    isValid = false;
  }

  if (phone.length !== 11 || phone.indexOf("03") !== 0 || isNaN(phone)) {
    document.getElementById("errPhone").innerHTML = "Enter valid 11-digit number starting with 03.";
    isValid = false;
  }

  if (area === "") {
    document.getElementById("errArea").innerHTML = "Please select your area.";
    isValid = false;
  }

  if (date === "") {
    document.getElementById("errDate").innerHTML = "Please select a preferred date.";
    isValid = false;
  }

  if (slot === "") {
    document.getElementById("errSlot").innerHTML = "Please select a time slot.";
    isValid = false;
  }

  if (isValid === false) {
    return false;
  }

  var newBooking = {
    id: new Date().getTime(),
    provider: document.getElementById("hiddenProviderName").value,
    service: document.getElementById("hiddenServiceName").value,
    customer: name,
    phone: phone,
    area: area,
    date: date,
    slot: slot,
    notes: notes === "" ? "None" : notes,
    status: "Pending"
  };

  savedBookings.unshift(newBooking);
  localStorage.setItem("sahulat_bookings", JSON.stringify(savedBookings));

  document.getElementById("confirmBanner").classList.remove("hidden");
  renderBookings();

  setTimeout(function() {
    closeModal("bookingModal");
    document.getElementById("my-bookings").scrollIntoView({ behavior: "smooth" });
  }, 1500);

  return false;
}

function renderBookings() {
  var container = document.getElementById("bookingsList");
  document.getElementById("bookingCount").innerHTML = savedBookings.length;

  if (savedBookings.length === 0) {
    container.innerHTML = "<p>No bookings yet. Click 'Book Now' on any provider above to book a service!</p>";
    return;
  }

  var html = "";
  for (var i = 0; i < savedBookings.length; i++) {
    var b = savedBookings[i];
    html += `
      <div class="booking-card">
        <div class="booking-top">
          <h4>${b.service}</h4>
          <span class="status-badge status-${b.status}">${b.status}</span>
        </div>
        <p class="card-info"><strong>Provider:</strong> ${b.provider}</p>
        <p class="card-info"><strong>Customer:</strong> ${b.customer} (${b.phone})</p>
        <p class="card-info"><strong>Schedule:</strong> ${b.date} | ${b.slot}</p>
        <p class="card-info"><strong>Area:</strong> ${b.area}</p>
        <div class="booking-actions">
          <button class="btn-primary" style="padding:6px 12px; font-size:12px;" onclick="changeStatus(${b.id}, 'Confirmed')">Confirm Booking</button>
          <button class="btn-secondary" style="padding:6px 12px; font-size:12px;" onclick="changeStatus(${b.id}, 'Cancelled')">Cancel</button>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

function changeStatus(bookingId, newStatus) {
  for (var i = 0; i < savedBookings.length; i++) {
    if (savedBookings[i].id === bookingId) {
      savedBookings[i].status = newStatus;
      break;
    }
  }
  localStorage.setItem("sahulat_bookings", JSON.stringify(savedBookings));
  renderBookings();
}

renderProviders(providers);
renderBookings();