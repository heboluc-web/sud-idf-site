"use client";

import { useState, useRef, useEffect } from "react";

import Script from "next/script";

export default function Reservation() {

  const [form, setForm] = useState({

    nom: "",

    email: "",

    telephone: "",

    vehicule: "",

    passagers: "",

    bagages: "",

    service: "",

    greeter: "non",

    greeterTripType: "simple",
    departIsAirport: false,
arriveeIsAirport: false,
departIsStation: false,
arriveeIsStation: false,

    numeroVol: "",

    numeroVolRetour: "",

    numeroTrain: "",

    numeroTrainRetour: "",

    depart: "",

    arrivee: "",

    date: "",

    heure: "",

    tripType: "simple",

    returnDate: "",

    returnTime: "",

    message: "",

    distance: "",

    duree: "",

    dureeMiseADispo: "3",

    dureeSeminaire: "4",

    prix: "",

    detailsPrix: "",

    tarification: "",

  });

  const [formError, setFormError] = useState("");

  const [gpsEnCours, setGpsEnCours] = useState(false);

  const [departSuggestions, setDepartSuggestions] = useState<any[]>([]);

  const [arriveeSuggestions, setArriveeSuggestions] = useState<any[]>([]);

  const formRef = useRef<HTMLFormElement>(null);

  const departTokenRef = useRef<any>(null);

  const arriveeTokenRef = useRef<any>(null);

  const departRequestIdRef = useRef(0);

  const arriveeRequestIdRef = useRef(0);

  const tarifRequestIdRef = useRef(0);

    const departPlaceValideRef = useRef(false);

  const arriveePlaceValideRef = useRef(false);

const handleChange = (e: any) => {

    const { name, value } = e.target;

    if (name === "depart" || name === "arrivee") {

            tarifRequestIdRef.current += 1;

if (name === "depart") {

        departPlaceValideRef.current = false;

      } else {

        arriveePlaceValideRef.current = false;

      }

      setForm((prev) => ({

        ...prev,

        [name]: value,

        distance: "",

        duree: "",

        prix: "",

        detailsPrix: "",

        tarification: "",

      }));

      return;

    }

    if (name === "service") {

      tarifRequestIdRef.current += 1;

      setForm((prev) => ({

        ...prev,

        service: value,

        numeroVol: "",

        numeroVolRetour: "",

        numeroTrain: "",

        numeroTrainRetour: "",

        prix: "",

        detailsPrix: "",

        distance: "",

        duree: "",

        tarification: "",

      }));

      return;

    }

    if (name === "vehicule") {

      const maxPassagers =
        value === "Minibus" ? 24 :
        value === "Mercedes Classe V" ? 7 :
        value === "Range Rover" || value === "Eco/Berline" ||
        value === "Mercedes Classe S" ||
        value === "Mercedes-Maybach Classe S" ||
        value === "Mercedes Classe E" ? 3 : 10;

      setForm((prev) => {

        const passagersActuels = parseInt(prev.passagers || "0", 10);

        return {

          ...prev,

          vehicule: value,

          passagers:

            passagersActuels > maxPassagers

              ? String(maxPassagers)

              : prev.passagers,

        };

      });

      return;

    }

    if (name === "passagers") {

      const maxPassagers = getMaxPassagers();

      if (value === "") {

        setForm((prev) => ({ ...prev, passagers: "" }));

        return;

      }

      const nombre = Number(value);

      const passagersCorriges = Math.min(

        Math.max(Number.isFinite(nombre) ? nombre : 1, 1),

        maxPassagers

      );

      setForm((prev) => {

        const nouveauNombre = String(passagersCorriges);

        const maxBagages = getMaxBagagesPour(passagersCorriges, prev.vehicule);

        const bagagesActuels = parseInt(prev.bagages || "0", 10);

        return {

          ...prev,

          passagers: nouveauNombre,

          bagages:

            bagagesActuels > maxBagages

              ? String(maxBagages)

              : prev.bagages,

        };

      });

      return;

    }

    if (name === "bagages") {

      if (value === "") {

        setForm((prev) => ({ ...prev, bagages: "" }));

        return;

      }

      const nombre = Number(value);

      if (form.vehicule === "Minibus") {
        setForm((prev) => ({
          ...prev,
          bagages: String(Math.max(Number.isFinite(nombre) ? nombre : 0, 0)),
        }));
        return;
      }

      const maxBagages = getMaxBagagesPour(
        parseInt(form.passagers || "0", 10),
        form.vehicule
      );

      const bagagesCorriges = Math.min(

        Math.max(Number.isFinite(nombre) ? nombre : 0, 0),

        maxBagages

      );

      setForm((prev) => ({

        ...prev,

        bagages: String(bagagesCorriges),

      }));

      return;

    }

    // Les changements de type de trajet ou d'horaire/date du retour
    // invalident immédiatement l'ancien tarif pour éviter un montant périmé.
    if (name === "tripType" || name === "returnDate" || name === "returnTime") {
      tarifRequestIdRef.current += 1;
      setForm((prev) => ({
        ...prev,
        [name]: value,
        prix: "",
        detailsPrix: "",
        distance: "",
        duree: "",
        tarification: "",
      }));
      return;
    }

    setForm((prev) => ({

      ...prev,

      [name]: value,

    }));

  };

  const getGooglePlaces = async () => {

    if (typeof window === "undefined" || !(window as any).google?.maps?.importLibrary) {

      return null;

    }

    return await (window as any).google.maps.importLibrary("places");

  };

  const searchAddress = async (

    value: string,

    field: "depart" | "arrivee"

  ) => {

    const text = value.trim();

    if (field === "depart") {

      setDepartSuggestions([]);

    } else {

      setArriveeSuggestions([]);

    }

    if (text.length < 2) return;

    const places = await getGooglePlaces();

    if (!places) return;

    const {

      AutocompleteSessionToken,

      AutocompleteSuggestion,

    } = places as any;

    const tokenRef =

      field === "depart" ? departTokenRef : arriveeTokenRef;

    const requestIdRef =

      field === "depart"

        ? departRequestIdRef

        : arriveeRequestIdRef;

    if (!tokenRef.current) {

      tokenRef.current = new AutocompleteSessionToken();

    }

    const requestId = ++requestIdRef.current;

    try {

      const { suggestions } =

        await AutocompleteSuggestion.fetchAutocompleteSuggestions({

          input: text,

          includedRegionCodes: ["fr"],

          language: "fr",

          region: "fr",

          sessionToken: tokenRef.current,

        });

      if (requestId !== requestIdRef.current) return;

      const results = suggestions

        .filter((item: any) => item.placePrediction)

        .slice(0, 5);

      if (field === "depart") {

        setDepartSuggestions(results);

      } else {

        setArriveeSuggestions(results);

      }

    } catch (error) {

      console.error("Google Autocomplete:", error);

    }

  };

  const selectAddress = async (

    suggestion: any,

    field: "depart" | "arrivee"

  ) => {

    const prediction = suggestion.placePrediction;

    if (!prediction) return;

    try {

      const place = prediction.toPlace();

      await place.fetchFields({

        fields: ["formattedAddress", "displayName", "types", "addressComponents"],

      });

      const address =

        place.formattedAddress ||

        place.displayName ||

        prediction.text?.toString() ||

        "";

      const types: string[] = place.types || [];

const nomLieu = (
  place.displayName ||
  place.formattedAddress ||
  prediction.text?.toString() ||
  ""
).toLowerCase();

const estCDG =
  nomLieu.includes("cdg") ||
  nomLieu.includes("charles-de-gaulle") ||
  nomLieu.includes("charles de gaulle") ||
  nomLieu.includes("roissy");

const estOrly =
  nomLieu.includes("orly");

const isAirport =
  estCDG ||
  estOrly ||
  types.includes("airport");

const isTrainStation =
  !isAirport &&
  (
    types.includes("train_station") ||
    types.includes("transit_station")
  );
      const components = place.addressComponents || [];

      const hasStreetNumber = components.some((component: any) =>

        component.types?.includes("street_number")

      );

      const hasRoute = components.some((component: any) =>

        component.types?.includes("route")

      );

      const precisePlaceTypes = [

        "street_address", "premise", "subpremise", "airport", "train_station",

        "transit_station", "subway_station", "bus_station", "lodging",

        "point_of_interest", "establishment", "hospital", "university",

        "shopping_mall", "tourist_attraction", "park", "restaurant",

      ];

      const isPreciseAddress =

        (hasStreetNumber && hasRoute) ||

        types.some((type) => precisePlaceTypes.includes(type));

      if (!isPreciseAddress) {

        setFormError("Veuillez sélectionner une adresse précise (numéro et rue) ou un lieu identifié, comme un aéroport, une gare ou un hôtel.");

        if (field === "depart") departPlaceValideRef.current = false;

        else arriveePlaceValideRef.current = false;

        setForm((prev) => ({

          ...prev,

          distance: "",

          duree: "",

          prix: "",

          detailsPrix: "",

          tarification: "",

        }));

        return;

      }

      setFormError("");

      setForm((prev) => ({

        ...prev,

        [field]: address,
        [field === "depart" ? "departIsAirport" : "arriveeIsAirport"]: isAirport,

[field === "depart" ? "departIsStation" : "arriveeIsStation"]: isTrainStation,

        distance: "",

        duree: "",

        prix: "",

        detailsPrix: "",

        tarification: "",

      }));

      if (field === "depart") {

        departPlaceValideRef.current = true;

        setDepartSuggestions([]);

        departTokenRef.current = null;

      } else {

        arriveePlaceValideRef.current = true;

        setArriveeSuggestions([]);

        arriveeTokenRef.current = null;

      }

    } catch (error) {

      console.error("Google place selection:", error);

    }

  };

  const utiliserMaPosition = () => {

    if (!navigator.geolocation) {

      setFormError("La géolocalisation n’est pas disponible sur cet appareil.");

      return;

    }

    const google = (window as any).google;

    if (!google?.maps?.Geocoder) {

      setFormError("Google Maps est encore en cours de chargement. Réessayez dans quelques secondes.");

      return;

    }

    setGpsEnCours(true);

    setFormError("");

    navigator.geolocation.getCurrentPosition(

      (position) => {

        const geocoder = new google.maps.Geocoder();

        geocoder.geocode(

          { location: { lat: position.coords.latitude, lng: position.coords.longitude } },

          (results: any[], status: string) => {

            setGpsEnCours(false);

            if (status !== "OK" || !results?.length) {

              setFormError("Impossible de trouver une adresse précise à cette position. Vous pouvez saisir l’adresse manuellement.");

              return;

            }

            const preciseResult = results.find((result: any) => {

              const types: string[] = result.types || [];

              const components = result.address_components || [];

              const hasStreetNumber = components.some((component: any) =>

                component.types?.includes("street_number")

              );

              const hasRoute = components.some((component: any) =>

                component.types?.includes("route")

              );

              return (hasStreetNumber && hasRoute) ||

                types.some((type) => ["street_address", "premise", "subpremise"].includes(type));

            });

            if (!preciseResult) {

              setFormError("La position obtenue ne permet pas d’identifier une adresse complète. Saisissez une adresse précise ou choisissez une suggestion Google Maps.");

              return;

            }

            departPlaceValideRef.current = true;

            setDepartSuggestions([]);

            departTokenRef.current = null;

            tarifRequestIdRef.current += 1;

            setForm((prev) => ({

              ...prev,

              depart: preciseResult.formatted_address,

              distance: "",

              duree: "",

              prix: "",

              detailsPrix: "",

              tarification: "",

            }));

            setFormError("");

          },

        );

      },

      (error) => {

        setGpsEnCours(false);

        if (error.code === error.PERMISSION_DENIED) {

          setFormError("Autorisez la localisation dans votre navigateur, ou saisissez une adresse manuellement.");

        } else {

          setFormError("Impossible d’obtenir votre position. Vous pouvez saisir une adresse manuellement.");

        }

      },

      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },

    );

  };

  const calculerMiseADispo = () => {

    const heures = Math.max(2, parseInt(form.dureeMiseADispo || "3", 10));

    const tarifsHoraires: Record<string, number> = {

      "Eco/Berline": 60,

      "Mercedes Classe E": 90,

      "Mercedes Classe V": 100,

      "Mercedes Classe S": 130,

      "Mercedes-Maybach Classe S": 170,

      "Range Rover": 120,

    };

    const tarifHoraire = tarifsHoraires[form.vehicule] || 100;

    const prixTTC = heures * tarifHoraire;

    const kmInclus = heures * 25;

    setForm((prev) => ({

      ...prev,

      distance: `${Math.round(kmInclus)} km inclus`,

      duree: `${heures} h`,

      prix: `${Math.round(prixTTC)} € TTC`,

      detailsPrix: `${heures} h / ${Math.round(kmInclus)} km inclus`,

    }));

  };

  const calculerTarifPourTrajet = (
    departTrajet: string,
    arriveeTrajet: string,
    heureTrajet: string,
    element: any
  ): { prixTTC: number; detailsPrix: string; distanceText: string; dureeText: string } | null => {
        const distanceText = element.distance?.text || "";

        const dureeText = element.duration?.text || "";

const departNormalise = departTrajet.toLowerCase();

const arriveeNormalisee = arriveeTrajet.toLowerCase();

const texteTrajet = `${departNormalise} ${arriveeNormalisee}`;

const heureCourse = parseInt(heureTrajet.split(":")[0] || "12", 10);

const estNuit = heureCourse >= 19 || heureCourse < 6;

const contientParis = texteTrajet.includes("paris");

const departEstParis =

  departNormalise.includes("paris") ||

  departNormalise.includes("750");

const arriveeEstParis =

  arriveeNormalisee.includes("paris") ||

  arriveeNormalisee.includes("750");

const trajetParisParis = departEstParis && arriveeEstParis;

        // ===== ZONES FORFAITAIRES : NOM COMPLET + APPELLATION COURTE =====

        // CDG : Terminal 1/T1, Terminal 2A/T2A ... Terminal 2G/T2G, Terminal 3/T3.

        const contientTerminalCDG =

          /\bterminal\s*(1|2\s*[a-g]|3)\b/.test(texteTrajet) ||

          /\bt(1|2\s*[a-g]|3)\b/.test(texteTrajet);

        const contientZoneCDG =

          texteTrajet.includes("roissy") ||

          texteTrajet.includes("le mesnil-amelot") ||

          texteTrajet.includes("le mesnil amelot") ||

          texteTrajet.includes("tremblay-en-france") ||

          texteTrajet.includes("tremblay en france") ||

          texteTrajet.includes("95700") ||

          texteTrajet.includes("93290") ||

          texteTrajet.includes("77990");

        const contientCDG =

          texteTrajet.includes("cdg") ||

          texteTrajet.includes("charles de gaulle") ||

          texteTrajet.includes("charles-de-gaulle") ||

          texteTrajet.includes("aeroport paris-charles") ||

          texteTrajet.includes("aéroport paris-charles") ||

          texteTrajet.includes("paris charles de gaulle") ||

          contientZoneCDG ||

          (contientTerminalCDG && contientZoneCDG);

        // Orly : aéroport + terminaux en toutes lettres et appellations courtes.

        const contientOrly =

          texteTrajet.includes("orly") ||

          texteTrajet.includes("paris-orly") ||

          texteTrajet.includes("terminal 1 orly") ||

          texteTrajet.includes("terminal 2 orly") ||

          texteTrajet.includes("terminal 3 orly") ||

          texteTrajet.includes("terminal 4 orly") ||

          texteTrajet.includes("orly 1") ||

          texteTrajet.includes("orly 2") ||

          texteTrajet.includes("orly 3") ||

          texteTrajet.includes("orly 4");

        const contientLeBourget =

          texteTrajet.includes("le bourget") ||

          texteTrajet.includes("paris-le bourget") ||

          texteTrajet.includes("93350");

        const contientBeauvais =

          texteTrajet.includes("beauvais") ||

          texteTrajet.includes("bva") ||

          texteTrajet.includes("tillé") ||

          texteTrajet.includes("tille") ||

          texteTrajet.includes("60000") ||

          texteTrajet.includes("rte de l'aéroport") ||

          texteTrajet.includes("route de l'aéroport");

        // Disneyland / Val d'Europe et établissements directement associés.

        const contientDisney =

          texteTrajet.includes("disneyland") ||

          texteTrajet.includes("disneyland paris") ||

          texteTrajet.includes("marne-la-vallée") ||

          texteTrajet.includes("marne la vallée") ||

          texteTrajet.includes("marne-la-vallee") ||

          texteTrajet.includes("coupvray") ||

          texteTrajet.includes("77700") ||

          texteTrajet.includes("val d'europe") ||

          texteTrajet.includes("val d’europe") ||

          texteTrajet.includes("hotel disney") ||

          texteTrajet.includes("hôtel disney") ||

          texteTrajet.includes("newport bay") ||

          texteTrajet.includes("sequoia lodge") ||

          texteTrajet.includes("cheyenne") ||

          texteTrajet.includes("santa fe") ||

          texteTrajet.includes("marvel") ||

          texteTrajet.includes("davy crockett") ||

          texteTrajet.includes("explorers") ||

          texteTrajet.includes("dream castle") ||

          texteTrajet.includes("magic circus") ||

          texteTrajet.includes("radisson blu");

        const contientVersailles =

          texteTrajet.includes("versailles") ||

          texteTrajet.includes("château de versailles") ||

          texteTrajet.includes("chateau de versailles");

        const contientChantilly =

          texteTrajet.includes("chantilly") ||

          texteTrajet.includes("château de chantilly") ||

          texteTrajet.includes("chateau de chantilly");

        const contientAsterix =

  texteTrajet.includes("parc astérix") ||

  texteTrajet.includes("parc asterix") ||

  texteTrajet.includes("plailly") ||

  texteTrajet.includes("60128") ||

  texteTrajet.includes("arènes romaines") ||

       texteTrajet.includes("arenes romaines");

const tarifsJour: Record<string, Record<string, number>> = {
  "Eco/Berline": {
    parisParis: 80, parisAsterix: 110, parisOrly: 90, parisCDG: 100,
    cdgOrly: 110, parisLeBourget: 100, parisDisney: 115,
    parisVersailles: 120, parisBeauvais: 190, parisChantilly: 140,
  },
  "Mercedes Classe E": {
    parisParis: 100, parisAsterix: 138, parisOrly: 110, parisCDG: 127,
    cdgOrly: 152, parisLeBourget: 127, parisDisney: 142,
    parisVersailles: 141, parisBeauvais: 212, parisChantilly: 169,
  },
  "Mercedes Classe V": {
    parisParis: 110, parisAsterix: 163, parisOrly: 120, parisCDG: 138,
    cdgOrly: 195, parisLeBourget: 138, parisDisney: 169,
    parisVersailles: 186, parisBeauvais: 225, parisChantilly: 210,
  },
  "Range Rover": {
    parisParis: 160, parisAsterix: 225, parisOrly: 179, parisCDG: 205,
    cdgOrly: 220, parisLeBourget: 200, parisDisney: 220,
    parisVersailles: 225, parisBeauvais: 297, parisChantilly: 246,
  },
  "Mercedes Classe S": {
    parisParis: 150, parisAsterix: 215, parisOrly: 155, parisCDG: 186,
    cdgOrly: 203, parisLeBourget: 195, parisDisney: 219,
    parisVersailles: 215, parisBeauvais: 280, parisChantilly: 237,
  },
  "Mercedes-Maybach Classe S": {
    parisParis: 170, parisAsterix: 259, parisOrly: 212, parisCDG: 237,
    cdgOrly: 254, parisLeBourget: 254, parisDisney: 280,
    parisVersailles: 275, parisBeauvais: 330, parisChantilly: 297,
  },
};
        const tarifsKmJour: Record<string, number> = {
          "Eco/Berline": 1.80,
          "Mercedes Classe E": 2.00,
          "Mercedes Classe V": 2.25,
          "Range Rover": 2.80,
          "Mercedes Classe S": 3.20,
          "Mercedes-Maybach Classe S": 3.80,
        };

        const minimumJour: Record<string, number> = {
          "Eco/Berline": 30,
          "Mercedes Classe E": 40,
          "Mercedes Classe V": 55,
          "Range Rover": 65,
          "Mercedes Classe S": 75,
          "Mercedes-Maybach Classe S": 105,
        };

        const tarifsVehicule = tarifsJour[form.vehicule];
        const tarifKmJour = tarifsKmJour[form.vehicule];
        const minimumJourVehicule = minimumJour[form.vehicule];
        if (!tarifsVehicule || !tarifKmJour || !minimumJourVehicule) return null;

        const tarifKm = tarifKmJour;

        const minimum = minimumJourVehicule;

        const tarifsNuit = (tarif: number) => tarif + 10;

        let prixTTC = 0;

        let detailsPrix = "";

        let calculKilometrique = false;

const trajetParisParisApplicable =

  trajetParisParis &&

  !contientCDG &&

  !contientOrly &&

  !contientLeBourget &&

  !contientDisney &&

  !contientVersailles &&

  !contientBeauvais &&

  !contientChantilly &&

  !contientAsterix;

const trajetForfaitParisAeroport =

  contientParis &&

  (contientCDG || contientOrly || contientLeBourget || contientBeauvais);

const utiliserForfait =

  trajetParisParisApplicable ||

  trajetForfaitParisAeroport ||

  (contientCDG && contientOrly) ||

  (contientParis && contientDisney) ||

  (contientParis && contientVersailles) ||

  (contientParis && contientChantilly) ||

  (contientParis && contientAsterix);

if (trajetParisParisApplicable) {

  prixTTC = tarifsVehicule.parisParis;

  detailsPrix = "Forfait Paris ↔ Paris";

} else if (contientParis && contientCDG) {

  prixTTC = tarifsVehicule.parisCDG;

  detailsPrix = "Forfait Paris ↔ CDG";

} else if (contientParis && contientOrly) {

  prixTTC = tarifsVehicule.parisOrly;

  detailsPrix = "Forfait Paris ↔ Orly";

} else if (contientCDG && contientOrly) {

  prixTTC = tarifsVehicule.cdgOrly;

  detailsPrix = "Forfait CDG ↔ Orly";

} else if (contientParis && contientLeBourget) {

  prixTTC = tarifsVehicule.parisLeBourget;

  detailsPrix = "Forfait Paris ↔ Le Bourget";

} else if (contientParis && contientDisney) {

  prixTTC = tarifsVehicule.parisDisney;

  detailsPrix = "Forfait Paris ↔ Disneyland";

} else if (contientParis && contientVersailles) {

  prixTTC = tarifsVehicule.parisVersailles;

  detailsPrix = "Forfait Paris ↔ Versailles";

} else if (contientParis && contientBeauvais) {

  prixTTC = tarifsVehicule.parisBeauvais;

  detailsPrix = "Forfait Paris ↔ Beauvais";

} else if (contientParis && contientChantilly) {

  prixTTC = tarifsVehicule.parisChantilly;

  detailsPrix = "Forfait Paris ↔ Chantilly";

} else if (contientParis && contientAsterix && typeof tarifsVehicule.parisAsterix === "number") {

  prixTTC = tarifsVehicule.parisAsterix;

  detailsPrix = "Forfait Paris ↔ Parc Astérix";

} else {

    calculKilometrique = true;

  const distanceKm =

    typeof element.distance?.value === "number"

      ? element.distance.value / 1000

      : Number(

          distanceText

            .replace(",", ".")

            .replace(/[^0-9.]/g, "")

        );

  if (!Number.isFinite(distanceKm) || distanceKm <= 0) return null;

  const prixKilometrique = distanceKm * tarifKm;

  prixTTC = distanceKm <= 24
    ? Math.max(prixKilometrique, minimum)
    : prixKilometrique;

  detailsPrix = `${

    form.service === "Transfert gare"

      ? "Transfert standard / ville"

      : form.service === "Transport standard"

        ? "Transport standard régional"

        : "Transport régional"

  } — ${distanceKm.toFixed(1)} km × ${tarifKm.toFixed(2).replace(".", ",")} €/km${

    distanceKm <= 24 && prixKilometrique < minimum

      ? ` — minimum ${minimum} €`

      : ""

  }`;

}

       if (estNuit) {

  const trajetParisParisApplicable =

    trajetParisParis &&

    !contientCDG &&

    !contientOrly &&

    !contientLeBourget &&

    !contientDisney &&

    !contientVersailles &&

    !contientBeauvais &&

    !contientChantilly &&

    !contientAsterix;

  if (

    (form.service !== "Transport standard" && form.service !== "Transfert gare") ||

    trajetParisParisApplicable

  ) {

    prixTTC = tarifsNuit(prixTTC);

  }

  detailsPrix += " — tarif nuit : +10 € TTC";

}


const trajetAvecAeroport =

  contientCDG ||

  contientOrly ||

  contientLeBourget ||

  contientBeauvais;

// Supplément aéroport uniquement sur les trajets calculés au kilomètre.
if (calculKilometrique && trajetAvecAeroport) {
  prixTTC += 10;
  detailsPrix += " — supplément aéroport : +10 € TTC";
}

    const prixArrondi = Math.max(0, Math.round(prixTTC));
    return { prixTTC: prixArrondi, detailsPrix, distanceText, dureeText };
  };

  const calculerTrajet = async () => {

    // Identifiant de calcul : empêche une réponse Google Maps ancienne
    // d’écraser un tarif plus récent si le client modifie ses choix.
    const currentTarifRequestId = ++tarifRequestIdRef.current;

    const serviceSansAdresse = [

      "Mise à disposition",

      "Mariage",

      "VIP",

      "Longue distance",

      "Séminaire",

    ].includes(form.service);

    if (form.vehicule === "Minibus") {
      setForm((prev) => ({
        ...prev,
        distance: "",
        duree: "",
        prix: "SUR DEVIS PERSONNALISÉ",
        detailsPrix: "Tarif établi selon le trajet et les besoins de la prestation",
        tarification: "SUR DEVIS PERSONNALISÉ",
      }));
      return;
    }

    if (form.service === "Mise à disposition") {

      calculerMiseADispo();

      return;

    }

    if (serviceSansAdresse) {

      if (

        form.service === "Mariage" ||

        form.service === "VIP" ||

        form.service === "Longue distance"

      ) {

        setForm((prev) => ({

          ...prev,

          distance: "",

          duree: "",

          prix: "SUR DEVIS PERSONNALISÉ",

          detailsPrix: "Tarif établi selon les besoins de la prestation",

          tarification: "SUR DEVIS PERSONNALISÉ",

        }));

        return;

      }

      const dureeSeminaire = form.dureeSeminaire || "4";

      const estForfait8h = dureeSeminaire === "8";

      const tarifsSeminaire: Record<string, Record<string, number>> = {

        "Mercedes Classe E": { "4": 350, "8": 650 },

        "Mercedes Classe V": { "4": 430, "8": 780 },

        "Range Rover": { "4": 500, "8": 850 },

        "Mercedes Classe S": { "4": 520, "8": 920 },

        "Mercedes-Maybach Classe S": { "4": 680, "8": 1180 },

      };

      const heureCourse = parseInt(form.heure.split(":")[0] || "12", 10);

      const tarifBase = tarifsSeminaire[form.vehicule]?.[dureeSeminaire];

      if (typeof tarifBase !== "number") {
        setForm((prev) => ({
          ...prev,
          distance: "",
          duree: "",
          prix: "SUR DEVIS PERSONNALISÉ",
          detailsPrix: "Tarif séminaire sur demande pour ce véhicule",
          tarification: "SUR DEVIS PERSONNALISÉ",
        }));
        return;
      }

      const prixTTC = tarifBase;

      const kmInclus = estForfait8h ? 200 : 100;

      setForm((prev) => ({

        ...prev,

        distance: `${kmInclus} km inclus`,

        duree: `${dureeSeminaire} h`,

        prix: `${prixTTC} € TTC`,

        detailsPrix: `Forfait séminaire : ${dureeSeminaire} h / ${kmInclus} km inclus`,

        tarification: "",

      }));

      return;

    }

    if (form.tripType === "aller-retour") {
      if (!form.returnDate || !form.returnTime) {
        setForm((prev) => ({ ...prev, prix: "", detailsPrix: "" }));
        return;
      }
      if (form.returnDate < form.date || (form.returnDate === form.date && form.returnTime <= form.heure)) {
        setForm((prev) => ({ ...prev, prix: "", detailsPrix: "" }));
        return;
      }
    }

    if (!departPlaceValideRef.current || !arriveePlaceValideRef.current) {

      setForm((prev) => ({

        ...prev,

        distance: "",

        duree: "",

        prix: "",

        detailsPrix: "",

        tarification: "",

      }));

      return;

    }

    if (!(window as any).google || !form.depart || !form.arrivee || !form.vehicule) return;

    const google = (window as any).google;

    if (!google?.maps?.DistanceMatrixService) {

      console.error("Google Distance Matrix indisponible.");

      return;

    }

   const service = new google.maps.DistanceMatrixService();

const estAdresseCDG = (adresse: string) => {
  const texte = adresse.toLowerCase();
  return (
    texte.includes("cdg") ||
    texte.includes("charles-de-gaulle") ||
    texte.includes("charles de gaulle") ||
    (texte.includes("roissy") && form.departIsAirport) ||
    (texte.includes("roissy") && form.arriveeIsAirport) ||
    (texte.includes("tremblay-en-france") && (form.departIsAirport || form.arriveeIsAirport)) ||
    (texte.includes("tremblay en france") && (form.departIsAirport || form.arriveeIsAirport)) ||
    (texte.includes("mesnil-amelot") && (form.departIsAirport || form.arriveeIsAirport))
  );
};

const adresseCDGUnique =
  "Aéroport Paris-Charles de Gaulle, 95700 Roissy-en-France, France";

const departPourCalcul = estAdresseCDG(form.depart)
  ? adresseCDGUnique
  : form.depart;

const arriveePourCalcul = estAdresseCDG(form.arrivee)
  ? adresseCDGUnique
  : form.arrivee;

service.getDistanceMatrix(
  {
    origins: [departPourCalcul],
    destinations: [arriveePourCalcul],
    travelMode: google.maps.TravelMode.DRIVING,
    unitSystem: google.maps.UnitSystem.METRIC,
  },

      (response: any, status: any) => {

        if (currentTarifRequestId !== tarifRequestIdRef.current) return;

        if (

          status !== "OK" ||

          !response?.rows?.[0]?.elements?.[0] ||

          response.rows[0].elements[0].status !== "OK"

        ) {

          return;

        }

        const element = response.rows[0].elements[0];

        const aller = calculerTarifPourTrajet(form.depart, form.arrivee, form.heure, element);
        if (!aller) return;

        if (form.tripType !== "aller-retour") {
          setForm((prev) => ({
            ...prev,
            distance: aller.distanceText,
            duree: aller.dureeText,
            prix: `${aller.prixTTC} € TTC`,
            detailsPrix: aller.detailsPrix,
          }));
          return;
        }

        // En aller-retour, le trajet retour est calculé séparément dans le sens inverse,
        // avec l'heure de retour et les mêmes règles tarifaires que l'aller.
        service.getDistanceMatrix(
          {
           origins: [arriveePourCalcul],
destinations: [departPourCalcul],
            travelMode: google.maps.TravelMode.DRIVING,
            unitSystem: google.maps.UnitSystem.METRIC,
          },
          (retourResponse: any, retourStatus: any) => {
            if (currentTarifRequestId !== tarifRequestIdRef.current) return;
            const retourElement = retourResponse?.rows?.[0]?.elements?.[0];
            if (retourStatus !== "OK" || !retourElement || retourElement.status !== "OK") {
              setForm((prev) => ({
                ...prev,
                prix: "",
                detailsPrix: "Impossible de calculer le trajet retour. Vérifiez les adresses.",
              }));
              return;
            }

            const retour = calculerTarifPourTrajet(form.arrivee, form.depart, form.returnTime, retourElement);
            if (!retour) {
              setForm((prev) => ({
                ...prev,
                prix: "",
                detailsPrix: "Impossible de calculer le tarif du retour.",
              }));
              return;
            }

            const remiseAllerRetour = 10;
            const totalTTC = Math.max(0, aller.prixTTC + retour.prixTTC - remiseAllerRetour);
            setForm((prev) => ({
              ...prev,
              distance: `${aller.distanceText} aller / ${retour.distanceText} retour`,
              duree: `${aller.dureeText} aller / ${retour.dureeText} retour`,
              prix: `${totalTTC} € TTC`,
              detailsPrix: `Aller : ${aller.prixTTC} € TTC (${aller.detailsPrix}) + Retour : ${retour.prixTTC} € TTC (${retour.detailsPrix}) − remise aller-retour : 10 € TTC`,
            }));
          }
        );
      }

    );

  };

  useEffect(() => {

    const servicesSansAdresse = [

      "Mise à disposition",

      "Mariage",

      "VIP",

      "Longue distance",

      "Séminaire",

    ];

    if (servicesSansAdresse.includes(form.service)) {

      void calculerTrajet();

      return;

    }

    if (form.depart.trim() && form.arrivee.trim() && form.vehicule) {

      void calculerTrajet();

    }

  }, [form.depart, form.arrivee, form.vehicule, form.heure, form.service, form.dureeMiseADispo, form.dureeSeminaire, form.tripType, form.returnDate, form.returnTime]);

  const getMaxPassagers = () => {

  if (form.vehicule === "Minibus") return 24;

  if (form.vehicule === "Mercedes Classe V") return 7;

  if (form.vehicule === "Range Rover" || form.vehicule === "Eco/Berline") return 3;

  if (

    form.vehicule === "Mercedes Classe E" ||

    form.vehicule === "Mercedes Classe S" ||

    form.vehicule === "Mercedes-Maybach Classe S"

  )

    return 3;

  return 10;

};

  const getMaxBagagesPour = (passagers: number, vehicule: string) => {

    if (vehicule === "Minibus") return Number.POSITIVE_INFINITY;

    if (vehicule === "Range Rover" || vehicule === "Eco/Berline") return 3;

    if (

      vehicule === "Mercedes Classe E" ||

      vehicule === "Mercedes Classe S" ||

      vehicule === "Mercedes-Maybach Classe S"

    ) {

      return 3;

    }

    if (vehicule === "Mercedes Classe V") {

      return passagers >= 4 ? 6 : 10;

    }

    return 10;

  };

  const getMaxBagages = () =>

    getMaxBagagesPour(parseInt(form.passagers || "0", 10), form.vehicule);

  const sendWhatsApp = () => {

  const serviceSansAdresse = [
  "Mise à disposition",
  "Mariage",
  "VIP",
  "Longue distance",
  "Séminaire",
].includes(form.service);

    if (form.tripType === "aller-retour" && serviceSansAdresse) {
      setFormError("⚠️ L’option aller-retour est disponible uniquement pour les trajets avec un départ et une arrivée. Pour cette prestation, choisissez aller simple.");
      return;
    }

    if (!serviceSansAdresse &&

        (!departPlaceValideRef.current || !arriveePlaceValideRef.current)) {

      setFormError("⚠️ Sélectionnez une suggestion Google Maps pour le départ et l’arrivée.");

      return;

    }

    if (form.tripType === "aller-retour" &&
        form.returnDate && form.returnTime &&
        (form.returnDate < form.date || (form.returnDate === form.date && form.returnTime <= form.heure))) {
      setFormError("⚠️ Le retour doit avoir lieu après le départ.");
      return;
    }
    
const requiredFields = [
  form.nom,
  form.telephone,
  form.email,
  form.vehicule,
  form.passagers,
  ...(form.vehicule === "Minibus" ? [] : [form.bagages]),
  form.service,
  form.date,
  form.heure,
  ...(serviceSansAdresse ? [] : [form.depart, form.arrivee]),
  ...(form.tripType === "aller-retour"
    ? [form.returnDate, form.returnTime]
    : []),
];

const isValid = requiredFields.every(
  (field) => field != null && String(field).trim() !== ""
);

const nombrePassagers = parseInt(form.passagers || "0", 10);
const nombreBagages = parseInt(form.bagages || "0", 10);
const maxBagages = getMaxBagagesPour(nombrePassagers, form.vehicule);

if (
  !isValid ||
  nombrePassagers < 1 ||
  nombrePassagers > getMaxPassagers() ||
  nombreBagages < 0 ||
  nombreBagages > maxBagages
) {
  setFormError("⚠️ Merci de remplir tous les champs obligatoires et de vérifier le nombre de passagers et de bagages.");
  return;
}

    setFormError("");

    const message = `🚘 Nouvelle réservation SUD IDF

👤 Nom : ${form.nom}

📞 Téléphone : ${form.telephone}

📧 Email : ${form.email}

🚗 Véhicule : ${form.vehicule}

👥 Passagers : ${form.passagers}

🧳 Bagages : ${form.bagages}

🛎️ Service : ${form.service}

${

  ["Mise à disposition", "Mariage", "VIP", "Longue distance", "Séminaire"].includes(form.service)

    ? ""

    : `📍 Départ : ${form.depart}

📍 Arrivée : ${form.arrivee}

`

}📅 Date aller : ${form.date}

⏰ Heure aller : ${form.heure}

${form.service === "Transfert aéroport" ? `✈️ Numéro de vol aller : ${form.numeroVol}\n` : ""}${form.service === "Transfert gare" ? `🚆 Numéro de train aller : ${form.numeroTrain}\n` : ""}${form.tripType === "aller-retour" ? `🔁 Type : Aller-retour\n📅 Date retour : ${form.returnDate}\n⏰ Heure retour : ${form.returnTime}\n${form.service === "Transfert aéroport" ? `✈️ Numéro de vol retour : ${form.numeroVolRetour}\n` : ""}${form.service === "Transfert gare" ? `🚆 Numéro de train retour : ${form.numeroTrainRetour}\n` : ""}` : "🚘 Type : Aller simple\n"}💰 Tarif : ${form.prix}

📝 Message :

${form.message || "Aucun"}`;

    if (typeof window !== "undefined") {

      const gtag = (window as any).gtag;

      if (typeof gtag === "function") {

        gtag("event", "whatsapp_click", {

          event_category: "Lead",

          event_label: "WhatsApp",

          value: 1,

        });

      }

      window.open(

        `https://wa.me/33668863673?text=${encodeURIComponent(message)}`,

        "_blank"

      );

    }

  };

    const handleStripeCheckout = async (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();

    // Le bouton "devis" utilise le même formulaire et ses validations,
    // mais force l'envoi vers l'API de devis sans créer de paiement Stripe.
    const submitter = (e.nativeEvent as SubmitEvent).submitter;
    const forceDevis =
      submitter instanceof HTMLButtonElement &&
      submitter.dataset.action === "devis";
    // Vérification du suivi obligatoire pour le service Greeter
if (form.greeter === "oui") {
  if (form.departIsAirport || form.arriveeIsAirport) {
    if (!form.numeroVol.trim()) {
      setFormError("⚠️ Merci de renseigner le numéro de vol pour le service Greeter.");

document.getElementById("numeroVol")?.scrollIntoView({
  behavior: "smooth",
  block: "center",
});

document.getElementById("numeroVol")?.focus();

return;
    }

    if (
      form.greeterTripType === "aller-retour" &&
      !form.numeroVolRetour.trim()
    ) {
      setFormError("⚠️ Merci de renseigner le numéro de vol retour pour le service Greeter.");
      return;
    }
  }

  if (form.departIsStation || form.arriveeIsStation) {
    if (!form.numeroTrain.trim()) {
      setFormError("⚠️ Merci de renseigner le numéro de train pour le service Greeter.");
      return;
    }

    if (
      form.greeterTripType === "aller-retour" &&
      !form.numeroTrainRetour.trim()
    ) {
      setFormError("⚠️ Merci de renseigner le numéro de train retour pour le service Greeter.");
      return;
    }
  }
}

    if (form.tripType === "aller-retour") {
      if (!form.returnDate || !form.returnTime) {
        setFormError("⚠️ Merci de renseigner la date et l’heure du retour.");
        return;
      }
      if (form.returnDate < form.date || (form.returnDate === form.date && form.returnTime <= form.heure)) {
        setFormError("⚠️ Le retour doit avoir lieu après le départ.");
        return;
      }
    }

    const serviceSansAdresse = [

      "Mise à disposition", "Mariage", "VIP", "Longue distance", "Séminaire",

    ].includes(form.service);

    if (form.tripType === "aller-retour" && serviceSansAdresse) {
      setFormError("⚠️ L’option aller-retour est disponible uniquement pour les trajets avec un départ et une arrivée. Pour cette prestation, choisissez aller simple.");
      return;
    }

    if (!serviceSansAdresse &&

        (!departPlaceValideRef.current || !arriveePlaceValideRef.current)) {

      setFormError("⚠️ Sélectionnez une suggestion Google Maps pour le départ et l’arrivée.");

      return;

    }

    if (!formRef.current) return;

    const formElement = formRef.current;

setFormError("");

    try {

      // Récupération des données du formulaire

      const formData = new FormData(formElement);

      const formDataObject = Object.fromEntries(formData.entries());

      // On conserve les informations déjà présentes dans l'état du formulaire

      const prixTotalFinal =
  prixTotalTTC > 0
    ? `${prixTotalTTC} € TTC`
    : form.prix;

const reservationData = {
  ...formDataObject,
  ...form,

  name: formDataObject.nom,
  phone: formDataObject.telephone,

  // Montant final transmis à Stripe
  prix: prixTotalFinal,
  amount: prixTotalFinal,

  // Détail des prestations pour le suivi de la réservation
  prixVtcTTC: prixVtcTTC,
  prixGreeterTTC: prixGreeterTTC,
  booking_kind:
    form.greeter === "oui"
      ? "greeter_avec_vtc"
      : "reservation_vtc",

  date: form.date,
  time: form.heure,
  vehicle: form.vehicule,
  passengers: form.passagers,
};

      // Si aucun tarif TTC n'est disponible :

      // il s'agit d'une demande de devis, on conserve FormSubmit.

      // Valider exactement le tarif transmis dans reservationData,
      // afin d'éviter de tester un champ caché différent du prix envoyé.
      const amountNumber = Number(
        String(reservationData.prix || "")
          .replace(",", ".")
          .replace(/[^\d.]/g, "")
      );

      if (!forceDevis && form.tripType === "aller-retour" && amountNumber <= 0) {
        setFormError("⚠️ Le tarif aller-retour n'est pas encore calculé. Vérifiez les adresses et les horaires.");
        return;
      }

          if (forceDevis || !Number.isFinite(amountNumber) || amountNumber <= 0) {

      // Demande de devis sans paiement :

      // envoi vers notre API Brevo dédiée.

      const response = await fetch("/api/reservation/devis", {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify(reservationData),

      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {

        throw new Error(

          result.error || "Erreur lors de l'envoi de la demande de devis."

        );

      }

      window.location.href = "/merci?type=devis";

      return;

    }

      // Réservation avec paiement : création de la session Stripe

      const response = await fetch(

        "/api/stripe/create-checkout-session",

        {

          method: "POST",

          headers: {

            "Content-Type": "application/json",

          },

          body: JSON.stringify(reservationData),

        }

      );

      const result = await response.json();

      if (!response.ok || !result.url) {

        throw new Error(

          result.error || "Impossible de créer le paiement Stripe."

        );

      }

      // Redirection vers Stripe Checkout

      window.location.href = result.url;

    } catch (error) {

      console.error("Erreur réservation / paiement :", error);

      setFormError(

        error instanceof Error

          ? `⚠️ ${error.message}`

          : "⚠️ Impossible de traiter la réservation. Veuillez réessayer."

      );

    }

  };


  // ==========================================
  // CALCUL DU TOTAL VTC + GREETER (TTC)
  // ==========================================

  const prixVtcTTC = Number(
    String(form.prix || "")
      .replace(",", ".")
      .replace(/[^\d.]/g, "")
  );

  const nombrePassagers = Number(form.passagers || 0);

  const prixGreeterUnitaire =
    nombrePassagers >= 1 && nombrePassagers <= 4
      ? 280
      : nombrePassagers > 4
        ? 280 + (nombrePassagers - 4) * 80
        : 0;

  const prixGreeterTTC =
    form.greeter === "oui"
      ? form.greeterTripType === "aller-retour"
        ? Math.max(0, prixGreeterUnitaire * 2 - 20)
        : prixGreeterUnitaire
      : 0;

  const prixTotalTTC =
    Number.isFinite(prixVtcTTC) && prixVtcTTC > 0
      ? prixVtcTTC + prixGreeterTTC
      : 0;


  return (

    
<main
  className="min-h-screen text-white px-6 py-20"
  style={{
    backgroundImage:
     "linear-gradient(rgba(0,0,0,0.40), rgba(0,0,0,0.55)), url('/images/accueil-avion-mercedes.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    backgroundRepeat: "no-repeat",
  }}
>


      <Script

        src={`https\://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&loading=async&v=weekly`}

        strategy="afterInteractive"

      />

<div className="max-w-6xl mx-auto bg-black/45 p-6 md:p-8 rounded-2xl border border-amber-500/20 shadow-2xl shadow-amber-500/10">
      <section
  className="relative isolate mb-10 flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-amber-500/40 px-6 py-10 text-center shadow-xl shadow-amber-500/10"
>
  <div className="relative z-10 w-72 h-32 bg-white p-1.5 overflow-hidden">
    <img
      src="/logo.png"
      alt="SUD IDF Executive Transport"
      className="w-full h-full object-fill"
    />
  </div>

  <h1 className="relative z-10 mt-5 text-3xl font-semibold text-white drop-shadow-lg sm:text-4xl">
    Réserver votre chauffeur
  </h1>

  <p className="relative z-10 mt-3 max-w-xl text-sm text-gray-100 drop-shadow-md sm:text-base">
    Remplissez le formulaire, nous vous répondrons rapidement
  </p>
</section>

        <form

          ref={formRef}

          onSubmit={handleStripeCheckout}

          className="space-y-6"

        >

          <input type="hidden" name="_captcha" value="false" />

          <input type="hidden" name="_subject" value="Nouvelle réservation VTC" />

          <input type="hidden" name="_replyto" value={form.email} />

          <input type="hidden" name="_template" value="table" />

          <input

            type="hidden"

            name="_next"

            value="https://www.sudidfexecutivetransport.fr/merci"

          />

          <input

            type="hidden"

            name="_autoresponse"

            value="Merci pour votre demande. Nous vous répondrons rapidement."

          />

          <input type="hidden" name="distance" value={form.distance} />

          <input type="hidden" name="duree" value={form.duree} />

          <input type="hidden" name="tripType" value={form.tripType} />
          <input type="hidden" name="returnDate" value={form.returnDate} />
          <input type="hidden" name="returnTime" value={form.returnTime} />
          <input type="hidden" name="prix" value={form.prix} />

          <input type="hidden" name="detailsPrix" value={form.detailsPrix} />

          <input type="hidden" name="tarification" value={form.tarification} />

          <section className="space-y-4 rounded-2xl border border-amber-500/20 bg-neutral-950/60 p-5">
            <h2 className="text-lg font-semibold text-amber-400">Vos coordonnées</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <input

            name="nom"

            value={form.nom}

            onChange={handleChange}

            required

            placeholder="Nom / Prénom"

            className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

          />

          <input

            name="email"

            value={form.email}

            onChange={handleChange}

            required

            type="email"

            placeholder="Email"

            className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

          />

          <input

            name="telephone"

            value={form.telephone}

            onChange={handleChange}

            required

            placeholder="Téléphone"

            className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

          />

            </div>
          </section>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <section className="space-y-4 rounded-2xl border border-amber-500/20 bg-neutral-950/60 p-5">
              <h2 className="text-lg font-semibold text-amber-400">Votre prestation</h2>
              <div className="space-y-4">
          <select

            name="vehicule"

            value={form.vehicule}

            onChange={handleChange}

            required

            className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

          >

            <option value="">Type de véhicule</option>

<option value="Eco/Berline">Economy / Berline</option>

            <option value="Mercedes Classe V">Mercedes Classe V – Van Premium</option>

<option value="Range Rover">Range Rover – SUV Premium</option>

<option value="Mercedes Classe E">Mercedes Classe E – Business</option>

<option value="Mercedes Classe S">Mercedes Classe S – Prestige</option>

<option value="Mercedes-Maybach Classe S">Mercedes-Maybach – Excellence</option>

<option value="Minibus">Minibus / Sprinter</option>

          </select>

          <input

            name="passagers"

            value={form.passagers}

            onChange={handleChange}

            required

            type="number"

            min="1"

            max={getMaxPassagers()}

            placeholder={`Passagers max ${getMaxPassagers()}`}

            className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

          />

          <input

            name="bagages"

            value={form.bagages}

            onChange={handleChange}

            required={form.vehicule !== "Minibus"}

            type="number"

            min="0"

            max={form.vehicule === "Minibus" ? undefined : getMaxBagages()}

            placeholder={form.vehicule === "Minibus" ? "Nombre de bagages (facultatif, sans limite)" : `Bagages max ${getMaxBagages()}`}

            className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

          />

          {form.vehicule && form.passagers && (

            <p className="text-xs text-gray-400 -mt-2">

              {form.vehicule === "Minibus"
                ? "Minibus / Sprinter : jusqu’à 24 passagers. Bagages facultatifs, sans limite prédéfinie."
                : form.vehicule === "Eco/Berline"
                  ? "Eco/Berline : maximum 3 passagers et 3 bagages."
                : form.vehicule === "Range Rover"

                ? "Range Rover : maximum 3 valises."

                : form.vehicule === "Mercedes Classe E" ||

                  form.vehicule === "Mercedes Classe S" ||

                  form.vehicule === "Mercedes-Maybach Classe S"

                  ? "Berline : maximum 3 bagages (2 grandes valises + 1 valise cabine)."

                  : parseInt(form.passagers, 10) <= 3

                    ? "Classe V (1 à 3 passagers) : jusqu’à 10 valises."

                    : "Classe V (4 à 7 passagers) : maximum 6 valises."}

            </p>

          )}

          <select

            name="service"

            value={form.service}

            onChange={handleChange}

            required

            className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

          >

            <option value="">Type de service</option>

            <option value="Transport standard">Transfert standard / Transfert ville</option>

            <option>Transfert aéroport</option>

            <option>Transfert gare</option>

            <option>Mise à disposition</option>

            <option>Mariage</option>

            <option>VIP</option>

            <option>Longue distance</option>

            <option value="Séminaire">Séminaire / Conférence / Congrès / Événement</option>

          </select>
          
          {form.service === "Séminaire" && (
  <select
    name="dureeSeminaire"
    value={form.dureeSeminaire}
    onChange={handleChange}
    required
    className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"
  >
    <option value="4">Événement : 4 heures / 100 km</option>
    <option value="8">Événement : 8 heures / 200 km</option>
  </select>
)}
          
          {/* OPTION SERVICE GREETER */}
          <div className="rounded-xl border border-amber-500/30 bg-neutral-900 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-amber-400">
                Service Greeter
              </p>
              <a
                href="/service-greeter"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-amber-400 underline hover:text-amber-300"
              >
                Découvrir le service Greeter →
              </a>
            </div>

            <p className="text-sm text-gray-300">
              Souhaitez-vous bénéficier d'un accueil personnalisé à votre arrivée ?
            </p>

            <div className="flex flex-wrap gap-6 text-white">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="greeter"
                  value="non"
                  checked={form.greeter === "non"}
                  onChange={handleChange}
                />
                Non
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="greeter"
                  value="oui"
                  checked={form.greeter === "oui"}
                  onChange={handleChange}
                />
                Oui
              </label>
            </div>

                        {form.greeter === "oui" && (
              <div className="space-y-3 border-t border-amber-500/20 pt-3">
                <p className="text-sm font-semibold text-amber-400">
                  Type de prestation Greeter
                </p>
                <div className="flex flex-wrap gap-6 text-white">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="greeterTripType"
                      value="simple"
                      checked={form.greeterTripType === "simple"}
                      onChange={handleChange}
                    />
                    Aller simple
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="greeterTripType"
                      value="aller-retour"
                      checked={form.greeterTripType === "aller-retour"}
                      onChange={handleChange}
                    />
                    Aller-retour
                  </label>
                </div>
              </div>
            )}

          </div>

          {(form.departIsAirport || form.arriveeIsAirport) && (
            <div className="space-y-3 rounded-xl border border-amber-500/20 bg-neutral-900 p-4">
              <p className="font-semibold text-amber-400">Suivi du vol</p>
              <input
  name="numeroVol"
  id="numeroVol"
  value={form.numeroVol}
  onChange={handleChange}
  placeholder="Numéro de vol aller"
  className={`w-full p-3 bg-neutral-950 rounded-xl border ${
    formError?.includes("numéro de vol")
      ? "border-red-500"
      : "border-amber-500/20"
  }`}
/>

{formError?.includes("numéro de vol") && (
  <p className="mt-2 text-sm text-red-400">
    ⚠️ Merci de renseigner le numéro de vol pour le service Greeter.
  </p>
)}
             {(form.tripType === "aller-retour" ||
  (form.greeter === "oui" && form.greeterTripType === "aller-retour")) && (
                <input
                  name="numeroVolRetour"
                  value={form.numeroVolRetour}
                  onChange={handleChange}
                  placeholder="Numéro de vol retour"
                  className="w-full p-3 bg-neutral-950 rounded-xl border border-amber-500/20"
                />
              )}
            </div>
          )}

          {(form.departIsStation || form.arriveeIsStation) && (
            <div className="space-y-3 rounded-xl border border-amber-500/20 bg-neutral-900 p-4">
              <p className="font-semibold text-amber-400">Suivi du train</p>
              <input
                name="numeroTrain"
                value={form.numeroTrain}
                onChange={handleChange}
                placeholder="Numéro de train aller"
                className="w-full p-3 bg-neutral-950 rounded-xl border border-amber-500/20"
              />
              {(form.tripType === "aller-retour" ||
  (form.greeter === "oui" && form.greeterTripType === "aller-retour")) && (
                <input
                  name="numeroTrainRetour"
                  value={form.numeroTrainRetour}
                  onChange={handleChange}
                  placeholder="Numéro de train retour"
                  className="w-full p-3 bg-neutral-950 rounded-xl border border-amber-500/20"
                />
              )}
            </div>
          )}

          {form.service === "Mise à disposition" && (

            <select

              name="dureeMiseADispo"

              value={form.dureeMiseADispo}

              onChange={handleChange}

              required

              className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

            >

              <option value="3">Durée de mise à disposition : 3 h minimum</option>
              <option value="4">4 heures</option>
              <option value="5">5 heures</option>
              <option value="6">6 heures</option>
              <option value="7">7 heures</option>
              <option value="8">8 heures</option>

            </select>

          )}

          

              </div>
            </section>

            <section className="space-y-4 rounded-2xl border border-amber-500/20 bg-neutral-950/60 p-5">
              <h2 className="text-lg font-semibold text-amber-400">Votre trajet</h2>
              <div className="space-y-4">
          {!["Mise à disposition", "Mariage", "VIP", "Longue distance", "Séminaire"].includes(form.service) && (

            <>

              <div className="relative">

                <input

                  name="depart"

                  value={form.depart}

                  onChange={(e) => {

                    handleChange(e);

                    void searchAddress(e.target.value, "depart");

                  }}

                  required

                  autoComplete="off"

                  placeholder="Départ (adresse complète)"

                  className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

                />

                <button

                  type="button"

                  onClick={utiliserMaPosition}

                  disabled={gpsEnCours}

                  className="mt-2 w-full text-left text-sm text-yellow-400 hover:text-yellow-300 disabled:opacity-60"

                >

                  {gpsEnCours ? "📍 Recherche de votre position…" : "📍 Utiliser ma position actuelle pour le départ"}

                </button>

                {departSuggestions.length > 0 && (

                  <div className="absolute z-50 left-0 right-0 mt-1 overflow-hidden rounded-xl border border-gray-300 bg-white text-black shadow-xl">

                    {departSuggestions.map((suggestion, index) => (

                      <button

                        key={`depart-${index}`}

                        type="button"

                        onMouseDown={(e) => e.preventDefault()}

                        onClick={() => void selectAddress(suggestion, "depart")}

                        className="block w-full px-4 py-3 text-left text-sm hover:bg-gray-100 border-b border-gray-200 last:border-b-0"

                      >

                        {suggestion.placePrediction.text.toString()}

                      </button>

                    ))}

                  </div>

                )}

              </div>

              <div className="relative">

                <input

                  name="arrivee"

                  value={form.arrivee}

                  onChange={(e) => {

                    handleChange(e);

                    void searchAddress(e.target.value, "arrivee");

                  }}

                  required

                  autoComplete="off"

                 placeholder="Arrivée (adresse complète)"

                  className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

                />

                {arriveeSuggestions.length > 0 && (

                  <div className="absolute z-50 left-0 right-0 mt-1 overflow-hidden rounded-xl border border-gray-300 bg-white text-black shadow-xl">

                    {arriveeSuggestions.map((suggestion, index) => (

                      <button

                        key={`arrivee-${index}`}

                        type="button"

                        onMouseDown={(e) => e.preventDefault()}

                        onClick={() => void selectAddress(suggestion, "arrivee")}

                        className="block w-full px-4 py-3 text-left text-sm hover:bg-gray-100 border-b border-gray-200 last:border-b-0"

                      >

                        {suggestion.placePrediction.text.toString()}

                      </button>

                    ))}

                  </div>

                )}

              </div>

            </>

          )}

          <div className="flex gap-4">

            <input

              name="date"

              value={form.date}

              onChange={handleChange}

              type="date"

              required

              className="w-1/2 p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

            />

            <input

              name="heure"

              value={form.heure}

              onChange={handleChange}

              type="time"

              required

              className="w-1/2 p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

            />

          </div>

          <div className="space-y-3 rounded-xl border border-amber-500/20 bg-neutral-900 p-4">
            <p className="font-semibold text-amber-400">Type de trajet</p>
            <div className="flex flex-wrap gap-5">
              <label className="flex items-center gap-2">
                <input type="radio" name="tripType" value="simple" checked={form.tripType === "simple"} onChange={handleChange} />
                Aller simple
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="tripType" value="aller-retour" checked={form.tripType === "aller-retour"} onChange={handleChange} />
                Aller-retour
              </label>
            </div>
            {(form.tripType === "aller-retour" ||
  (form.greeter === "oui" && form.greeterTripType === "aller-retour")) && (
              <div className="space-y-2">
                <p className="text-sm text-gray-300">Informations du retour</p>
                <div className="flex gap-4">
                  <input name="returnDate" value={form.returnDate} onChange={handleChange} type="date" min={form.date || undefined} required aria-label="Date du retour" className="w-1/2 p-3 bg-neutral-950 rounded-xl border border-amber-500/20" />
                  <input name="returnTime" value={form.returnTime} onChange={handleChange} type="time" required aria-label="Heure du retour" className="w-1/2 p-3 bg-neutral-950 rounded-xl border border-amber-500/20" />
                </div>
                <p className="text-xs text-gray-400">La remise de 10 € TTC s’appliquera uniquement si l’aller-retour est sélectionné.</p>
              </div>
            )}
          </div>

              </div>
            </section>
          </div>

          <textarea

            name="message"

            value={form.message}

            onChange={handleChange}

            placeholder="Informations complémentaires"

            className="w-full p-3 bg-neutral-900 rounded-xl border border-amber-500/20"

          />

          {(form.prix || form.tarification) && (
  <div className="rounded-2xl border border-amber-500/30 bg-neutral-950 p-5">

    {form.tarification ? (
      <>
        <p className="text-gray-400 text-sm text-center">
          Tarification
        </p>

        <p className="text-yellow-400 text-3xl font-bold mt-2 text-center">
          {form.tarification}
        </p>
      </>
    ) : (
      <>
        {form.greeter === "oui" && prixGreeterTTC > 0 ? (
          <div className="space-y-3 mb-4">

            <div className="flex justify-between items-center gap-3">
              <span className="text-gray-300">
                Service de transport privé
              </span>
              <span className="text-white font-semibold">
                {prixVtcTTC} € TTC
              </span>
            </div>

            <div className="flex justify-between items-center gap-3">
              <span className="text-gray-300">
                Service Greeter
              </span>
              <span className="text-white font-semibold">
                {prixGreeterTTC} € TTC
              </span>
            </div>

            <div className="border-t border-amber-500/30 pt-3" />
          </div>
        ) : null}

        <p className="text-gray-400 text-sm text-center">
          {form.greeter === "oui"
            ? "TOTAL VTC + GREETER"
            : "Tarif"}
        </p>

        <p className="text-yellow-400 text-4xl font-bold mt-1 text-center">
          {prixTotalTTC > 0
            ? `${prixTotalTTC} € TTC`
            : form.prix}
        </p>

      </>
    )}

  </div>
)}
          <button

            type="submit"

            className="w-full flex items-center justify-center py-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold rounded-2xl hover:scale-[1.02] transition-all duration-300"

          >

            ✨ Payer en ligne en toute sécurité

          </button>

          <button
            type="submit"
            data-action="devis"
            className="w-full flex items-center justify-center py-4 mt-3 border border-amber-400 text-amber-300 font-semibold rounded-2xl hover:bg-amber-400/10 transition-all duration-300"
          >
            ✉️ Envoyer ma demande de devis
          </button>

          {formError && (

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-center">

              {formError}

            </div>

          )}

        </form>

        <button

          type="button"

          onClick={sendWhatsApp}

          className="w-full flex items-center justify-center gap-3 border border-yellow-500/30 bg-black hover:bg-yellow-500/10 text-yellow-400 py-4 rounded-xl transition-all duration-300 mt-4"

        >

          📲 Envoyer ma demande via WhatsApp

        </button>

        <a

          href="tel:+33668863673"

          onClick={() => {

            if (

              typeof window !== "undefined" &&

              typeof (window as any).gtag === "function"

            ) {

              (window as any).gtag("event", "phone_click", {

                event_category: "Lead",

                event_label: "Telephone",

                value: 1,

              });

            }

          }}

          className="w-full flex items-center justify-center gap-3 border border-yellow-500/30 bg-black hover:bg-yellow-500/10 text-yellow-400 py-4 rounded-xl transition-all duration-300 mt-4"

        >

          📞 Appeler maintenant

        </a>

      </div>

        {/* Section gestion de réservation */}
<div className="max-w-3xl mx-auto mt-8 rounded-2xl border border-[#C6A04A] bg-black p-5 text-center shadow-lg shadow-[#C6A04A]/10 sm:p-6">
  <h2 className="text-lg font-bold text-[#D4AF62]">
    Déjà une réservation ?
  </h2>

  <p className="mt-3 text-sm text-white">
    Consultez votre dossier pour demander une modification ou une annulation.
  </p>

<a
  href="/reservation/acces"
  className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#C6A04A] px-6 py-4 font-semibold text-black transition hover:bg-[#D4AF62]"
>
  Gérer ma réservation
</a>


  <p className="mt-3 text-xs text-gray-400">
    Accédez à votre réservation pour gérer votre dossier.
  </p>
</div>

    </main>

  );

}
