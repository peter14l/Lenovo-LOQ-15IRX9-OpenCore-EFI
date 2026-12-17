# Lenovo LOQ 15IRX9 / 15IAX9 — OpenCore EFI

<p align="center">
  <a href="https://github.com/peter14l/Lenovo-LOQ-15IRX9-OpenCore-EFI"><img src="https://img.shields.io/badge/OpenCore-0.9.x-6366f1?style=for-the-badge" alt="OpenCore"></a>
  <a href="https://github.com/peter14l/Lenovo-LOQ-15IRX9-OpenCore-EFI"><img src="https://img.shields.io/badge/Hackintosh-macOS-22d3ee?style=for-the-badge" alt="macOS"></a>
  <a href="https://github.com/peter14l/Lenovo-LOQ-15IRX9-OpenCore-EFI"><img src="https://img.shields.io/badge/Lenovo-LOQ 15IRX9-0b0d10?style=for-the-badge" alt="Lenovo LOQ 15IRX9"></a>
  <a href="https://github.com/peter14l/Lenovo-LOQ-15IRX9-OpenCore-EFI"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT"></a>
</p>

A ready-to-use OpenCore EFI for the **Lenovo LOQ 15IRX9 / 15IAX9 (83GS)** running macOS.

**Keywords:** Lenovo LOQ 15IRX9 OpenCore EFI, Lenovo LOQ 15IAX9 Hackintosh, LOQ 15IRX9 macOS EFI, Hackintosh Lenovo LOQ, Lenovo LOQ 15IRX9 Wi-Fi Bluetooth, i5-12450HX OpenCore, Lenovo LOQ macOS bootloader

## What works

| Component | Status | Notes |
|-----------|--------|-------|
| Boot | ✅ | OpenCore boot picker |
| CPU / Power management | ✅ | i5-12450HX, CPUFriend + CPUFriendDataProvider |
| iGPU / Acceleration | ✅ | Intel UHD Graphics (Alder Lake-S), Metal/QuickSync acceleration |
| Wi-Fi | ✅ | Realtek RTL8852BE (802.11ax) |
| Bluetooth | ✅ | Realtek Bluetooth |
| Ethernet | ✅ | Realtek RTL8111/8168 Gigabit |
| Audio | ✅ | Intel HD Audio via AppleALC |
| Brightness / Fn keys | ✅ | BrightnessKeys, PNLF, ALSSD |
| Battery / SMC | ✅ | VirtualSMC + SMCBatteryManager + SMCLightSensor + SMCProcessor + SMCSuperIO |
| Sleep / Wake | ✅ | SSDT-EC, USBX |
| USB mapping | ✅ | USBToolBox + UTBDefault + XHCI-unsupported |
| NVMe SSD | ✅ | Micron 2500 via NVMeFix |
| Trackpad / Keyboard | ✅ | VoodooI2C, VoodooI2CHID, VoodooPS2Controller |
| OpenCanopy theme | ✅ | Graphical boot picker |

## Hardware specs

```
Machine:    Lenovo LOQ 15IRX9 / LOQ 15IAX9 (83GS)
Board:      LENOVO LNVNB161216
BIOS:       NECN54WW v1.54 (09/30/2026)
EC:         1.54
CPU:        Intel Core i5-12450HX (Alder Lake-HX)
            8 cores / 12 threads, up to 4.4 GHz
iGPU:       Intel UHD Graphics (Alder Lake-S) [8086:468b]
            Subsystem: Lenovo 17aa:3d07
            Metal / QuickSync acceleration working
dGPU:       NVIDIA GeForce RTX 3050 6 GB, **not working** in macOS
            (NVIDIA Turing+/Ada not supported on modern macOS — iGPU only)
RAM:        16 GB (15 GiB usable)
Storage:    Micron 2500 512 GB NVMe SSD (MTFDKCD512QGN)
Audio:      Intel 600 Series HD Audio [8086:7ad0]
Ethernet:   Realtek RTL8111/8168/8211/8411 Gigabit [10ec:8168]
Wi-Fi:      Realtek RTL8852BE PCIe 802.11ax [10ec:b852]
Bluetooth:  Realtek Bluetooth
```

> **Note:** This EFI is built for the iGPU-only configuration. Your unit has an **NVIDIA GeForce RTX 3050 6 GB** dGPU, which is **not driven** by this EFI (macOS does not support NVIDIA Turing+/Ada on modern macOS). Only the Intel UHD iGPU is used.

## EFI layout

```
EFI/
├── BOOT/
│   └── BOOTx64.efi
└── OC/
    ├── OpenCore.efi
    ├── config.plist
    ├── ACPI/            (SSDTs: PLUG-ALT, EC, USBX, PNLF, ALS0, BUS0, MCHC, XOSI)
    ├── Drivers/         (OpenRuntime, OpenCanopy, HfsPlus, NvmExpressDxe, XhciDxe, ...)
    ├── Kexts/           (Lilu, VirtualSMC, AppleALC, RealtekRTL8111, AirPort_RTW89,
    │                     airportRTLBluetooth, BlueToolFixup, NVMeFix, CPUFriend,
    │                     BrightnessKeys, VoodooI2C, VoodooPS2Controller, ...)
    ├── Resources/       (Audio)
    └── Tools/
```

## Kexts included

`Lilu`, `VirtualSMC`, `SMCBatteryManager`, `SMCLightSensor`, `SMCProcessor`, `SMCSuperIO`, `AppleALC`, `RealtekRTL8111`, `AirPort_RTW89`, `airportRTLBluetooth`, `BlueToolFixup`, `NVMeFix`, `AMFIAnchor`, `AMFIAnchorInjector`, `AMFIPass`, `BrightnessKeys`, `CPUFriend`, `CPUFriendDataProvider`, `CpuTopologyRebuild`, `RestrictEvents`, `USBToolBox`, `UTBDefault`, `XHCI-unsupported`, `VoodooI2C`, `VoodooI2CHID`, `VoodooPS2Controller`, `WhateverXe`.

## ACPI (SSDTs)

`SSDT-PLUG-ALT`, `SSDT-EC`, `SSDT-USBX`, `SSDT-PNLF`, `SSDT-ALS0`, `SSDT-BUS0`, `SSDT-MCHC`, `SSDT-XOSI`.

## Installation

1. Format a USB stick as **GPT + FAT32** (EFI system partition).
2. Mount the EFI partition of the USB stick.
3. Copy the `EFI/` folder from this repo onto the USB stick's EFI partition.
4. Reboot, enter BIOS (`F2` / `Novo`), and:
   - Disable **Secure Boot**
   - Enable **CSM / Legacy** if needed (OpenCore can boot without it)
   - Set SATA mode to **AHCI** if applicable
   - Disable **Intel SGX / VT-d** if you experience boot issues
5. Select the USB drive from the boot menu (`F12` / `Novo` → Boot Menu).
6. OpenCore picker will appear. Choose the macOS installer.

### Post-install

- Copy the `EFI/` folder to your target drive's EFI partition (macOS or a shared FAT32 ESP).
- Mount the target ESP, paste `EFI/`, set the boot order to prioritize OpenCore.
- Regenerate `config.plist` serials (BoardSerialNumber, SerialNumber, SmUUID, MLB) using **GenSMBIOS** before using iMessage/iCloud/FaceTime.

## config.plist highlights

- `PlatformInfo` → `Generic`: `MacBookPro18,1` (Alder Lake-HX, iGPU)
- `NVRAM` → `Add` → `7C436110-AB2A-4BBB-A880-FE41995C9F82`: `boot-args` includes `keepyms=1`, `debug=0x100`, `revpg=0` as needed
- `DeviceProperties` → PNP0C14 / EC rename, GPU properties for iGPU framebuffer
- `Kernel` → `Quirks`: `AppleXcpmCfgLock`, `AppleXcpmExtraMsrs`, `CustomSMBIOSGuid`, `DisableLinkeditJettison`, `LapicKernelPanic`, `PanicNoKextDump`, `PowerTimeoutKernelPanic`, `SetApfsTrimTimeout`, `XhciPortLimit`

## Credits

- [Acidanthera / OpenCore](https://github.com/acidanthera/OpenCorePkg)
- [Acidanthera / Lilu & friends](https://github.com/acidanthera)
- [VOODOOI2C / VoodooI2C](https://github.com/VoodooI2C/VoodooI2C)
- [OpenIntelWireless / itlwm](https://github.com/OpenIntelWireless/itlwm)
- [RTW89 / airportrtw89](https://github.com/openintelwireless/airportrtw89)
- [OpCore Simplify](https://github.com/Pavo-IM/OpCore-Simplify) — used to build and validate this EFI

## License

MIT. Use at your own risk. Back up your original EFI before flashing.

## Website

A visual version of this page is hosted at GitHub Pages: https://peter14l.github.io/Lenovo-LOQ-15IRX9-OpenCore-EFI/
