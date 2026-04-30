DashBoard App (REACT)

live demo: https://dashboard-app-ten-inky.vercel.app/



Hva er dette?

Dette er et interaktiv dashboard laget med React.

Applikasjonen inneholder login-system, brukerliste, søkefunskjon og et grafisk diagram som viser aktivitet.


Funksjoner

* Login system
* protected routes (kun tilgang til brukere etter login)
* Dashboard oversikt med statistikk
* Brukerliste med søkefunksjon
* live filtrering av brukere
* logg ut funksjon
* interaktiv graf (line chart)
* sidebar navigasjon


Teknologi brukt

* React
* React router
* Recharts
* LocalStorage
* CSS

Login system

Enkel login med epost og passord

ingen ekte backend

login lagres i localstorage

brukeren forblir logget inn etter refresh

logout fjerner lagret data


Dashboard funskjoner

oversikt side

* Viser antall brukere
* statisk info cards
* Graf som viser aktivitet over tid

Bruker side

* viser liste over brukere
* søkefelt for å filtrere brukere
* kun tilgjengelig etter login

Graf

* Bygget med Recharts
* Viser systemaktivitet per dag

SøkeFunksjon

* søker gjennom brukernavn
* Oppdateres i sanntid mens du skriver
* case-sensitive søk

Design

* Sidebar layout (navigasjon til venstre)
* Main Content område til høyre
* Cards for informasjon
* Grid layout for brukere
* Toast melding ved login
* Gradient design i sidebar

Hva jeg lærte

Dette prosjektet ble laget for å øve på:

React routing

State management

Login system (frontend)

Filterering og søk

Data visualisering

UI struktur og layout
