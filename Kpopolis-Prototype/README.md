# Kpopolis – prototip interfejsa

Projekt iz predmeta Interakcija čovjek–računar. Cilj je izrada interaktivnog prototipa web aplikacije Kpopolis koristeći HTML, CSS i JavaScript. U ovoj fazi nema backenda ni baze podataka.

## Stranice

| Fajl | Namjena |
| --- | --- |
| `index.html` | Početna stranica |
| `shop.html` | Katalog proizvoda |
| `product-details.html` | Detalji proizvoda |
| `cart.html` | Korpa |
| `checkout.html` | Završetak narudžbe |
| `custom-order.html` | Personalizovana narudžba |
| `profile.html` | Korisnički profil |

## Pokretanje

1. Otvoriti folder projekta u Visual Studio Codeu (File → Open Folder).
2. Otvoriti `index.html` u pregledniku ili koristiti lokalni server, npr. ekstenziju Live Server u VS Codeu.
3. Stranice su namjerno prazne; sadržaj i navigaciju treba izraditi.

## Organizacija

- `css/style.css` – zajednički stilovi; ostali CSS fajlovi su za pojedinačne stranice.
- `js/` – JavaScript funkcionalnosti.
- `assets/` – slike, ikonice i fontovi. `.gitkeep` čuva prazne foldere u Gitu.

## Timski rad

- `main` – stabilna verzija.
- `develop` – zajednička razvojna grana.
- `feature/naziv-stranice` – rad na pojedinačnoj stranici, npr. `feature/home`.
- Prije rada preuzeti najnovije izmjene; završene izmjene spojiti putem Pull Requesta na `develop`.
- Zajedno dogovoriti izgled navigacije, footera, boje i fontove prije izrade stranica.
