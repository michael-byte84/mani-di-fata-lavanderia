// data.js
const siteData = {
    phoneNumber: "+393351423360",
    displayPhone: "335 142 3360",
    
    news: [
        {
            data: "10 dicembre 2026",
            titolo: "Donazione capi usati 2026 sospesa",
            testo: "Si informa che per tutto il 2026 la raccolta di abiti usati sarà attiva dal lunedì al sabato, nella fascia oraria 08:00–13:00. Il servizio osserverà una pausa per l'intero mese di dicembre, con ripresa prevista per lunedì 11 gennaio 2027."
        },
        {
            data: "1 settembre 2026",
            titolo: "Ripristino orario consueto",
            testo: "Dal 1 settembre ritorna l'orario consueto: dal lunedì al sabato, dalle 08:00 alle 13:00 e dalle 15:00 alle 19:00; domenica chiuso."
        }
    ],

    orario: [
        { giorno: "Lunedì", ore: "08:00 - 13:00 | 15:00 - 19:00" },
        { giorno: "Martedì", ore: "08:00 - 13:00 | 15:00 - 19:00" },
        { giorno: "Mercoledì", ore: "08:00 - 13:00 | 15:00 - 19:00" },
        { giorno: "Giovedì", ore: "08:00 - 13:00 | 15:00 - 19:00" },
        { giorno: "Venerdì", ore: "08:00 - 13:00 | 15:00 - 19:00" },
        { giorno: "Sabato", ore: "08:00 - 13:00" },
        { giorno: "Domenica", ore: "Chiuso" }
    ],

    confronti: [
        {
            titolo: "Sandalo Estivo in Pelle & Zeppa",
            descrizione: "Sanificazione profonda della soletta interna, pulizia dettagliata del fascione e smacchiatura del bordo suola.",
            primaImg: "./sandalo-prima.jpeg",
            primaNote: "Soletta e zeppa macchiate",
            dopoImg: "./sandalo-dopo.jpeg",
            dopoNote: "Pelle idratata & suola candida"
        },
        {
            titolo: "Sneakers Adidas Campus in Camoscio",
            descrizione: "Lavaggio a mano specifico per camoscio, rimozione di macchie scure e ripristino dell'effetto vellutato originale.",
            primaImg: "./campus-prima.jpeg",
            primaNote: "Sporco ostinato & camoscio indurito",
            dopoImg: "./campus-dopo.jpeg",
            dopoNote: "Camoscio rigenerato e suola sbiancata"
        },
        {
            titolo: "Sabot UGG in Montone Scamosciato & Shearling",
            descrizione: "Trattamento delicato per pelli scamosciate, spazzolatura della trama, igienizzazione interna e ravvivamento del colore.",
            primaImg: "./ugg-prima.jpeg",
            primaNote: "Polvere e aloni d'uso",
            dopoImg: "./ugg-dopo.jpeg",
            dopoNote: "Pelo ravvivato & forma ripristinata"
        }
    ]
};
