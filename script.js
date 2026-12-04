// Game list
var games = [
    {
        name: "Valorant",
        type: ["Action", "Multiplayer"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0DMUbW4zYWwjaLGmePYmRrpqfNYE7NRFmB0RyCT7Nfg&s",
        link: "https://playvalorant.com"
    },

    {
        name: "Minecraft",
        type: ["Strategy", "Multiplayer"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-VPCDB-xI3vhjlWV5D_JcQoiGNbhHlQ2-RV2bGZfAgw&s=10",
        link: "https://www.minecraft.net"
    },

    {
        name: "Among Us",
        type: ["Multiplayer"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBnsoZAflAKltjLeRJGC4NaJ_mn2-DS6eRx_S-f3pCGQ&s=10",
        link: "https://www.innersloth.com/games/among-us/"
    },

    {
        name: "War Thunder",
        type: ["Action", "Multiplayer"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP1ZK6I0DxVxkRJKVicH3wdUGlprhZEB5VASlVPGBvru_4YWbyGYzIh5nfS4IcneFPpsxliQ&s=10",
        link: "https://warthunder.com"
    },

    {
        name: "Total War: Warhammer III",
        type: ["Strategy"],
        img: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRCm3in0qICMc2A_pkG3F4gC7fLxxLa58S-nYmRs_0RMPuCPsBY",
        link: "https://www.totalwar.com/games/warhammer-3/"
    },

    {
        name: "Helldiver 2",
        type: ["Action", "Multiplayer"],
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202602/0318/dcfa321b1e3df354400aef8cc9f22c2f4516810543dfb5a2.jpg",
        link: "https://www.playstation.com/en-us/games/helldivers-2/"
    },

    {
        name: "XCOM 2",
        type: ["Strategy"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGVcdgTWkgCJHP1OCM0Kaxio1UOxkxm0paB9pR5I2ZBrZZQJOS",
        link: "https://xcom.com"
    },
];

function showGame(type) {
    var gameGrid = document.getElementById("gameGrid")
    var game = ""
    for (var i = 0; i < games.length; i++) {
        if (type == "All" || games[i].type.includes(type)) {
            game += "<div class='g-card'>" +
            "<a href='" + games[i].link + "' target='_blank'>" +
            "<img src='" + games[i].img + "'>" +
            "<h3>" + games[i].name + "</h3>" +
            "</a>" +
            "<p>" + games[i].type.join(", ") + "</p>" + "</div>"
        }
    }
    gameGrid.innerHTML = game
}


if (document.getElementById("gameGrid")) {
    showGame("All")
}


var eventsGrid = document.getElementById("eventsGrid");

if (eventsGrid) {
var events = [
        {
            date: "Every Saturday, 3:00 PM",
            title: "Weekly Meetup",
            location: "Campus Gaming Room",
            type: "Weekly",
            description: "Casual play sessions and mini-tournaments. Drop in any time, no sign-up needed."
        },
        {
            date: "Fri, 28 Aug 2026, 6:00 PM",
            title: "Monthly Tournament",
            location: "Student Lounge",
            type: "Tournament",
            description: "Bracket-style tournament with prizes for the top 3 teams. Sign up at the Discord."
        },
        {
            date: "Wed, 2 Sep 2026, 5:00 PM",
            title: "Valorant Night",
            location: "Esports Room",
            type: "Tournament",
            description: "5v5 scrims for members of all ranks. Bring your own headset if you have one."
        },
        {
            date: "Sat, 5 Sep 2026, 12:00 PM",
            title: "New Member Orientation",
            location: "Campus Gaming Room",
            type: "Social",
            description: "New to the club? Come meet the committee and other members before the weekly meetup."
        },
        {
            date: "Fri, 18 Sep 2026, 7:00 PM",
            title: "LAN Party Social",
            location: "Student Lounge",
            type: "Social",
            description: "Bring your own laptop for a chill co-op gaming night. Snacks provided."
        }
    ];

    function showEvents(type) {
        var html = "";
        for (var i = 0; i < events.length; i++) {
            if (type == "All" || events[i].type == type) {
                html += `
                    <div class="e-card">
                        <div class="e-date">${events[i].date}</div>
                        <h3>${events[i].title}</h3>
                        <p>${events[i].location} &mdash; ${events[i].description}</p>
                        <span class="e-badge">${events[i].type}</span>
                    </div>`; }
        }
        eventsGrid.innerHTML = html;
    }
    showEvents("All");
}