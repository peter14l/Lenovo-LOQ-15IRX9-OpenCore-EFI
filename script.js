const specs = [
  { k: "Machine", v: "Lenovo LOQ 15IRX9 / LOQ 15IAX9 (83GS)", note: "Board: LENOVO LNVNB161216" },
  { k: "BIOS", v: "NECN54WW v1.54", note: "Released 09/30/2026 · EC: 1.54" },
  { k: "CPU", v: "Intel Core i5-12450HX", note: "Alder Lake-HX · 8C/12T · up to 4.4 GHz" },
  { k: "iGPU", v: "Intel UHD Graphics (Alder Lake-S)", note: "[8086:468b] · Metal / QuickSync acceleration" },
  { k: "RAM", v: "16 GB", note: "15 GiB usable" },
  { k: "Storage", v: "Micron 2500 512 GB NVMe SSD", note: "MTFDKCD512QGN · DRAM-less" },
  { k: "Audio", v: "Intel 600 Series HD Audio", note: "[8086:7ad0] via AppleALC" },
  { k: "Ethernet", v: "Realtek RTL8111/8168 Gigabit", note: "[10ec:8168]" },
  { k: "Wi-Fi", v: "Realtek RTL8852BE", note: "PCIe 802.11ax [10ec:b852]" },
  { k: "Bluetooth", v: "Realtek Bluetooth", note: "Working" },
  { k: "dGPU", v: "NVIDIA GeForce RTX 3050 6 GB", note: "Not working in macOS · iGPU only" },
];

const status = [
  "Boot / OpenCore picker",
  "CPU & power management",
  "iGPU acceleration",
  "Wi-Fi (RTL8852BE)",
  "Bluetooth",
  "Ethernet",
  "Audio",
  "Brightness / Fn keys",
  "Battery / SMC",
  "Sleep / Wake",
  "USB mapping",
  "NVMe SSD",
  "Trackpad / Keyboard",
  "OpenCanopy theme",
];

const tree = `EFI/
├── BOOT/
│   └── BOOTx64.efi
└── OC/
    ├── OpenCore.efi
    ├── config.plist
    ├── ACPI/          SSDT-PLUG-ALT, EC, USBX, PNLF, ALS0, BUS0, MCHC, XOSI
    ├── Drivers/       OpenRuntime, OpenCanopy, HfsPlus, NvmExpressDxe, XhciDxe, …
    ├── Kexts/         Lilu, VirtualSMC, AppleALC, RealtekRTL8111, AirPort_RTW89,
    │                   airportRTLBluetooth, BlueToolFixup, NVMeFix, CPUFriend,
    │                   BrightnessKeys, VoodooI2C, VoodooPS2Controller, …
    ├── Resources/     Audio
    └── Tools/`;

const steps = [
  { n: "1", t: "Prepare USB", d: "Format a USB stick as GPT + FAT32 (EFI system partition). Mount its EFI partition." },
  { n: "2", t: "Copy EFI", d: "Copy the EFI/ folder from this repo onto the USB stick’s EFI partition." },
  { n: "3", t: "BIOS tweaks", d: "Reboot into BIOS (F2 / Novo). Disable Secure Boot. Set SATA to AHCI if needed. Disable Intel SGX / VT-d if boot fails." },
  { n: "4", t: "Boot & install", d: "Press F12 / Novo → Boot Menu → select the USB. OpenCore picker appears; choose the macOS installer." },
  { n: "5", t: "Post-install", d: "Copy EFI/ to your target drive’s ESP. Regenerate SMBIOS serials (GenSMBIOS) before iMessage / iCloud." },
];

function init() {
  const specGrid = document.getElementById("specGrid");
  specGrid.innerHTML = specs.map(s => `
    <div class="spec-card reveal">
      <span class="spec-k">${s.k}</span>
      <span class="spec-v">${s.v}<span class="note">${s.note}</span></span>
    </div>
  `).join("");

  const statusGrid = document.getElementById("statusGrid");
  statusGrid.innerHTML = status.map(s => `
    <div class="status-card reveal">
      <div class="status-icon">✓</div>
      <div class="status-name">${s}</div>
    </div>
  `).join("");

  document.getElementById("efiTree").querySelector("code").textContent = tree;

  const stepsEl = document.getElementById("steps");
  stepsEl.innerHTML = steps.map(s => `
    <div class="step reveal">
      <div class="step-num">${s.n}</div>
      <div class="step-body">
        <h3>${s.t}</h3>
        <p>${s.d}</p>
      </div>
    </div>
  `).join("");
}

const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.addEventListener("DOMContentLoaded", () => {
  init();
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

  // Nav scroll effect + toggle
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    nav.style.borderBottom = window.scrollY > 10 ? "1px solid var(--border)" : "1px solid var(--border)";
  });

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  // Close mobile nav on link click
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
});
