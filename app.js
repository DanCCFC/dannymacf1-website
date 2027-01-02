const DEFAULT_DRIVERS = [
  {name:"otke44",wins:3,country:"barbados",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"DannyMacF1",wins:18,country:"wales",platform:"PC",favouriteF1Team:"Red Bull",favouriteF1Driver:"Max Verstappen",favouriteFootballTeam:"Cardiff City",driverNumber:"92"},
  {name:"evthelegend46",wins:8,country:"ireland",platform:"XBOX",favouriteF1Team:"Ferrari",favouriteF1Driver:"Charles Leclerc",favouriteFootballTeam:"Manchester City",driverNumber:"19"},
  {name:"Rhysvoaden1",wins:10,country:"britain",platform:"XBOX",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"Manchester United",driverNumber:"67"},
  {name:"FraserG",wins:1,country:"britain",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"Parv09",wins:2,country:"britain",platform:"PlayStation",favouriteF1Team:"Ferrari",favouriteF1Driver:"Charles Leclerc",favouriteFootballTeam:"Manchester United",driverNumber:"7"},
  {name:"Roca F1",wins:9,country:"scotland",platform:"XBOX",favouriteF1Team:"Ferrari",favouriteF1Driver:"Charles Leclerc",favouriteFootballTeam:"Liverpool",driverNumber:""},
  {name:"zchxq",wins:9,country:"britain",platform:"PlayStation",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"PRENClipz",wins:1,country:"britain",platform:"XBOX",favouriteF1Team:"McLaren",favouriteF1Driver:"Lando Norris",favouriteFootballTeam:"Liverpool",driverNumber:""},
  {name:"JoshsSzn",wins:1,country:"britain",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"pekima",wins:2,country:"netherlands",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:"2"},
  {name:"[FSR] DuneNY",wins:1,country:"britain",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"FormulaKyle2311",wins:1,country:"britain",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"oliverbroadford",wins:1,country:"wales",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"Turbo",wins:26,country:"britain",platform:"PlayStation",favouriteF1Team:"Ferrari",favouriteF1Driver:"Lewis Hamilton",favouriteFootballTeam:"",driverNumber:"21"},
  {name:"RogueMarshal",wins:2,country:"britain",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"[AERT] Max Lorrai",wins:4,country:"netherlands",platform:"PC",favouriteF1Team:"Red Bull",favouriteF1Driver:"Max Verstappen",favouriteFootballTeam:"",driverNumber:""},
  {name:"Alexgaitor",wins:1,country:"britain",platform:"PC",favouriteF1Team:"Ferrari",favouriteF1Driver:"Charles Leclerc",favouriteFootballTeam:"",driverNumber:""},
  {name:"Jouzam",wins:1,country:"britain",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"Stoobler",wins:3,country:"scotland",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"chronic-teziq",wins:7,country:"ireland",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"Hazzk81",wins:0,country:"britain",platform:"PlayStation",favouriteF1Team:"Audi",favouriteF1Driver:"Oscar Piastri",favouriteFootballTeam:"Horsham FC",driverNumber:"71"},
  {name:"wdonn",wins:0,country:"",platform:"",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"bramble618LN4",wins:3,country:"britain",platform:"PlayStation",favouriteF1Team:"McLaren",favouriteF1Driver:"Lando Norris",favouriteFootballTeam:"",driverNumber:"67"},
  {name:"AMS_Erik",wins:2,country:"netherlands",platform:"PlayStation",favouriteF1Team:"Red Bull",favouriteF1Driver:"Max Verstappen",favouriteFootballTeam:"",driverNumber:"13"},
  {name:"P_dawsonlover",wins:1,country:"britain",platform:"PlayStation",favouriteF1Team:"Haas",favouriteF1Driver:"Oliver Bearman",favouriteFootballTeam:"Spyhampton 👀🌳",driverNumber:"78"},
  {name:"bardelino",wins:1,country:"britain",platform:"PlayStation",favouriteF1Team:"Ferrari",favouriteF1Driver:"Lewis Hamilton",favouriteFootballTeam:"Tottenham Hotspur",driverNumber:"99"},
  {name:"[PMR] trapz",wins:1,country:"",platform:"PC",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""},
  {name:"Olimos_",wins:1,country:"britain",platform:"PlayStation",favouriteF1Team:"",favouriteF1Driver:"",favouriteFootballTeam:"",driverNumber:""}
];

const STORAGE_KEY = "dannymacf1-championship-v1";
const SUPABASE_URL = "https://gquowlvnftulcxivvjsq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZteeekopkfAljS0wMqLFbQ_VOBwjf-p";
let sharedChampionshipDrivers = null;

async function loadSharedChampionshipDrivers(){
  try {
    const response = await fetch(
      SUPABASE_URL + "/rest/v1/championship_drivers?select=name,wins,country,driver_number&order=name.asc",
      {headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+SUPABASE_PUBLISHABLE_KEY}}
    );
    if (!response.ok) throw new Error("Supabase request failed: "+response.status);
    const records = await response.json();
    if (!Array.isArray(records) || !records.length) throw new Error("No shared championship records returned");
    const defaults = new Map(DEFAULT_DRIVERS.map(driver => [driver.name.trim().toLowerCase(),driver]));
    sharedChampionshipDrivers = records.map(record => ({
      ...(defaults.get(String(record.name||"").trim().toLowerCase()) || {}),
      name:String(record.name||"").trim(),
      wins:Math.max(0,Number(record.wins)||0),
      country:String(record.country||""),
      driverNumber:String(record.driver_number||"")
    }));
    return true;
  } catch(error) {
    console.error("Could not load shared championship data; using local fallback.",error);
    return false;
  }
}

function getDrivers(){
  if (sharedChampionshipDrivers) return sharedChampionshipDrivers.map(driver => ({...driver}));
  const byName = new Map(DEFAULT_DRIVERS.map(driver => [driver.name.trim().toLowerCase(), driver]));
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_DRIVERS.map(driver => ({...driver}));
    const entries = JSON.parse(saved);
    if (!Array.isArray(entries)) return DEFAULT_DRIVERS.map(driver => ({...driver}));
    return entries.map(driver => ({
      ...(byName.get(String(driver.name || "").trim().toLowerCase()) || {}),
      ...driver
    }));
  } catch {
    return DEFAULT_DRIVERS.map(driver => ({...driver}));
  }
}
// Current metric shown in the nations table.
let countryStandingsMode = "total";

// Build the visible leaderboard from the saved or default driver list.

function renderLeaderboard(){
  const tbody = document.getElementById("leaderboardRows");
  if (!tbody) return;

  const countryRows = document.getElementById("countryStandingsRows");
  const expandWrap = document.getElementById("leaderboardExpandWrap");
  const expandButton = document.getElementById("leaderboardExpandToggle");
  const flagCodes = {
    barbados: "bb",
    britain: "gb",
    england: "gb-eng",
    wales: "gb-wls",
    scotland: "gb-sct",
    ireland: "ie",
    netherlands: "nl"
  };
  const countryLabels = {
    barbados: "Barbados",
    britain: "Britain",
    england: "England",
    wales: "Wales",
    scotland: "Scotland",
    ireland: "Ireland",
    netherlands: "Netherlands"
  };

  // In nation standings, British drivers are represented as England.
  // The main driver table keeps its original Britain label and flag.
  const standingsFlagCodes = {...flagCodes, britain: "gb-eng"};
  const standingsCountryLabels = {...countryLabels, britain: "England"};

  const drivers = getDrivers()
    .slice()
    .sort((a, b) => Number(b.wins) - Number(a.wins));

  tbody.replaceChildren();
  if (!drivers.length) {
    tbody.innerHTML = '<tr><td colspan="3">No results yet — check back after the next championship.</td></tr>';
  } else {
    let expanded = false;
    const updateExpandedRows = () => {
      const extraRows = tbody.querySelectorAll(".leaderboard-extra-row");
      extraRows.forEach(row => { row.hidden = !expanded; });
      if (expandButton) {
        expandButton.textContent = expanded ? "Show top 10 only" : "Show all drivers";
        expandButton.setAttribute("aria-expanded", String(expanded));
      }
    };

    drivers.forEach((driver, index) => {
      const tr = document.createElement("tr");
      const pos = index + 1;
      if (index >= 10) {
        tr.className = "leaderboard-extra-row";
        tr.hidden = true;
      }

      const positionCell = document.createElement("td");
      const position = document.createElement("span");
      position.className = "position-number";
      position.textContent = String(pos).padStart(2, "0");
      positionCell.appendChild(position);

      const driverCell = document.createElement("td");
      const driverContainer = document.createElement("div");
      driverContainer.className = "driver";

      const country = String(driver.country || "").trim().toLowerCase();
      const flagCode = flagCodes[country];
      if (flagCode) {
        const flag = document.createElement("img");
        flag.className = "driver-flag";
        flag.src = `https://flagcdn.com/${flagCode}.svg`;
        flag.alt = `${countryLabels[country] || country} flag`;
        flag.title = countryLabels[country] || country;
        flag.width = 36;
        flag.height = 24;
        flag.loading = "lazy";
        flag.draggable = false;
        driverContainer.appendChild(flag);
      } else {
        const badge = document.createElement("span");
        badge.className = "driver-badge";
        badge.textContent = String(driver.name || "?").trim().slice(0, 1).toUpperCase() || "?";
        driverContainer.appendChild(badge);
      }

      const name = document.createElement("button");
      name.className = "driver-name driver-profile-trigger";
      name.type = "button";
      name.textContent = driver.name || "Unknown driver";
      name.setAttribute("aria-haspopup", "dialog");
      name.addEventListener("click", () => openDriverProfile(driver));
      driverContainer.appendChild(name);
      driverCell.appendChild(driverContainer);

      // Make the full regular championship row open the same standard driver card.
      tr.classList.add("leaderboard-driver-row");
      tr.addEventListener("click", event => {
        if (event.target.closest("button, a")) return;
        openDriverProfile(driver);
      });

      const winsCell = document.createElement("td");
      const wins = Math.max(0, Number(driver.wins) || 0);
      const winsElement = document.createElement("span");
      winsElement.className = "wins";
      winsElement.append(document.createTextNode(String(wins)));
      const winsLabel = document.createElement("small");
      winsLabel.textContent = wins === 1 ? "WIN" : "WINS";
      winsElement.appendChild(winsLabel);
      winsCell.appendChild(winsElement);

      tr.append(positionCell, driverCell, winsCell);
      tbody.appendChild(tr);
    });

    if (expandWrap && expandButton) {
      expandWrap.hidden = drivers.length <= 10;
      expandButton.onclick = () => {
        expanded = !expanded;
        updateExpandedRows();
      };
      updateExpandedRows();
    }
  }

  if (countryRows) {
    const totalToggle=document.getElementById("countryStandingsTotalToggle");
    const averageToggle=document.getElementById("countryStandingsAverageToggle");
    const valueHeader=document.getElementById("countryStandingsValueHeader");
    const countryTotals = new Map();
    drivers.forEach(driver => {
      const rawCountry = String(driver.country || "").trim().toLowerCase();
      // Drivers with no nationality supplied are excluded from the country table.
      if (!rawCountry) return;
      // British entries are grouped under England in the nation standings.
      const key = rawCountry === "britain" ? "england" : rawCountry;
      const current = countryTotals.get(key) || {country:key, drivers:0, wins:0};
      current.drivers += 1;
      current.wins += Math.max(0, Number(driver.wins) || 0);
      countryTotals.set(key, current);
    });

    const standings = [...countryTotals.values()];
    const renderCountryRows = () => {
      countryRows.replaceChildren();
      const sortedStandings=standings.slice().sort((a,b)=>{
        if(countryStandingsMode==="average"){
          const averageDifference=(b.wins/b.drivers)-(a.wins/a.drivers);
          if(averageDifference!==0) return averageDifference;
          return b.wins-a.wins ||
            b.drivers-a.drivers ||
            String(standingsCountryLabels[a.country] || a.country).localeCompare(
              String(standingsCountryLabels[b.country] || b.country)
            );
        }
        return b.wins-a.wins ||
          (b.wins/b.drivers)-(a.wins/a.drivers) ||
          b.drivers-a.drivers ||
          String(standingsCountryLabels[a.country] || a.country).localeCompare(
            String(standingsCountryLabels[b.country] || b.country)
          );
      });

      if(valueHeader){
        valueHeader.textContent=countryStandingsMode==="average"?"AVG. / DRIVER":"CHAMPIONSHIPS";
      }
      if(totalToggle&&averageToggle){
        const showAverage=countryStandingsMode==="average";
        totalToggle.classList.toggle("is-active",!showAverage);
        averageToggle.classList.toggle("is-active",showAverage);
        totalToggle.setAttribute("aria-pressed",String(!showAverage));
        averageToggle.setAttribute("aria-pressed",String(showAverage));
      }

      if (!sortedStandings.length) {
        countryRows.innerHTML = '<tr><td colspan="4">Country standings will appear once championship data is available.</td></tr>';
        return;
      }

      sortedStandings.forEach((entry,index) => {
        const tr=document.createElement("tr");
        const posCell=document.createElement("td");
        const pos=document.createElement("span");
        pos.className="position-number";
        pos.textContent=String(index+1).padStart(2,"0");
        posCell.appendChild(pos);

        const nameCell=document.createElement("td");
        const displayCountryLabel=standingsCountryLabels[entry.country] || entry.country.charAt(0).toUpperCase()+entry.country.slice(1);
        const flagCode=standingsFlagCodes[entry.country];
        const countryContainer=document.createElement("button");
        countryContainer.type="button";
        countryContainer.className="country-standings-name country-profile-trigger";
        countryContainer.setAttribute("aria-haspopup","dialog");
        countryContainer.setAttribute("aria-label","View "+displayCountryLabel+" country profile");
        if(flagCode){
          const flag=document.createElement("img");
          flag.className="driver-flag";
          flag.src=`https://flagcdn.com/${flagCode}.svg`;
          flag.alt="";
          flag.width=36;
          flag.height=24;
          flag.loading="lazy";
          flag.draggable=false;
          countryContainer.appendChild(flag);
        }
        const label=document.createElement("strong");
        label.textContent=displayCountryLabel;
        countryContainer.appendChild(label);
        const registeredDrivers=drivers
          .filter(driver => {
            const rawCountry=String(driver.country || "").trim().toLowerCase();
            return rawCountry && (rawCountry === "britain" ? "england" : rawCountry) === entry.country;
          })
          .slice()
          .sort((a,b) => Number(b.wins)-Number(a.wins) || String(a.name || "").localeCompare(String(b.name || "")));
        countryContainer.addEventListener("click",() => openCountryProfile(entry,registeredDrivers,displayCountryLabel,flagCode));
        nameCell.appendChild(countryContainer);

        const driversCell=document.createElement("td");
        driversCell.className="country-count-cell";
        driversCell.textContent=String(entry.drivers);
        const valueCell=document.createElement("td");
        valueCell.className=countryStandingsMode==="average"?"country-average-cell":"country-wins-cell";
        valueCell.textContent=countryStandingsMode==="average"?(entry.wins/entry.drivers).toFixed(2):String(entry.wins);
        tr.append(posCell,nameCell,driversCell,valueCell);
        countryRows.appendChild(tr);
      });
    };

    if(totalToggle&&!totalToggle.dataset.handlerReady){
      totalToggle.dataset.handlerReady="true";
      totalToggle.addEventListener("click",()=>{
        countryStandingsMode="total";
        renderCountryRows();
      });
    }
    if(averageToggle&&!averageToggle.dataset.handlerReady){
      averageToggle.dataset.handlerReady="true";
      averageToggle.addEventListener("click",()=>{
        countryStandingsMode="average";
        renderCountryRows();
      });
    }
    renderCountryRows();
  }
}


const COUNTRY_PROFILE_CHART_COLOURS = [
  "#7db8ff", "#d9e9ff", "#4f8fe0", "#b5d2f4", "#315f9f",
  "#eff5ff", "#679bd9", "#91b7e8", "#426eae", "#c2d9f6"
];

function openCountryProfile(entry, registeredDrivers, countryLabel, flagCode) {
  const modal=document.getElementById("countryProfileModal");
  if(!modal) return;

  const flag=document.getElementById("countryProfileFlag");
  flag.replaceChildren();
  if(flagCode){
    const image=document.createElement("img");
    image.src=`https://flagcdn.com/${flagCode}.svg`;
    image.alt=countryLabel+" flag";
    image.width=48;
    image.height=32;
    image.draggable=false;
    flag.appendChild(image);
  }else{
    const initials=document.createElement("span");
    initials.className="profile-initials";
    initials.textContent=countryLabel.trim().slice(0,2).toUpperCase();
    initials.setAttribute("aria-hidden","true");
    flag.appendChild(initials);
  }

  document.getElementById("countryProfileName").textContent=countryLabel;
  document.getElementById("countryProfileMeta").textContent=
    registeredDrivers.length+" REGISTERED DRIVER"+(registeredDrivers.length===1?"":"S");

  const totalWins=Math.max(0,Number(entry.wins)||0);
  const averageWins=registeredDrivers.length?totalWins/registeredDrivers.length:0;
  document.getElementById("countryProfileWinCount").textContent=String(totalWins);
  document.getElementById("countryProfileWinLabel").textContent=
    totalWins===1?"TOTAL CHAMPIONSHIP":"TOTAL CHAMPIONSHIPS";
  document.getElementById("countryProfileAverageCount").textContent=averageWins.toFixed(2);

  const list=document.getElementById("countryProfileDriverList");
  list.replaceChildren();
  if(!registeredDrivers.length){
    const empty=document.createElement("p");
    empty.className="country-profile-empty";
    empty.textContent="No registered drivers are listed for this country yet.";
    list.appendChild(empty);
  }else{
    registeredDrivers.forEach(driver=>{
      const wins=Math.max(0,Number(driver.wins)||0);
      const row=document.createElement("div");
      row.className="country-profile-driver-row";
      const name=document.createElement("strong");
      name.className="country-profile-driver-name";
      name.textContent=driver.name||"Unknown driver";
      const score=document.createElement("span");
      score.className="country-profile-driver-score";
      const count=document.createElement("strong");
      count.textContent=String(wins);
      const caption=document.createElement("small");
      caption.textContent=wins===1?"WIN":"WINS";
      score.append(count,caption);
      row.append(name,score);
      list.appendChild(row);
    });
  }

  const pie=document.getElementById("countryProfilePie");
  const legend=document.getElementById("countryProfileChartLegend");
  const chartNote=document.getElementById("countryProfileChartNote");
  pie.replaceChildren();
  legend.replaceChildren();
  const chartDrivers=registeredDrivers.map((driver,index)=>({
    name:String(driver.name||"Unknown driver"),
    wins:Math.max(0,Number(driver.wins)||0),
    colour:COUNTRY_PROFILE_CHART_COLOURS[index%COUNTRY_PROFILE_CHART_COLOURS.length]
  }));
  const chartTotal=chartDrivers.reduce((sum,driver)=>sum+driver.wins,0);
  pie.setAttribute("role","img");
  pie.setAttribute("aria-label","Championship wins by driver for "+countryLabel);
  if(chartTotal>0){
    let current=0;
    const positiveDrivers=chartDrivers.filter(driver=>driver.wins>0);
    const segments=positiveDrivers.map((driver,index)=>{
      const start=current;
      const end=index===positiveDrivers.length-1?100:current+(driver.wins/chartTotal)*100;
      current=end;
      return `${driver.colour} ${start}% ${end}%`;
    });
    pie.style.background=`conic-gradient(${segments.join(",")})`;
    chartNote.textContent="Each slice represents a driver's share of the country's championship wins.";
  }else{
    pie.style.background="conic-gradient(#355071 0% 100%)";
    chartNote.textContent="No championship wins have been recorded for this country yet.";
  }

  chartDrivers.forEach(driver=>{
    const item=document.createElement("div");
    item.className="country-profile-legend-item";
    const swatch=document.createElement("span");
    swatch.className="country-profile-swatch";
    swatch.style.background=driver.colour;
    swatch.setAttribute("aria-hidden","true");
    const copy=document.createElement("div");
    copy.className="country-profile-legend-copy";
    const name=document.createElement("strong");
    name.textContent=driver.name;
    const detail=document.createElement("span");
    detail.textContent=driver.wins+" "+(driver.wins===1?"win":"wins");
    copy.append(name,detail);
    item.append(swatch,copy);
    legend.appendChild(item);
  });

  const listView=document.getElementById("countryProfileListView");
  const chartView=document.getElementById("countryProfileChartView");
  const listButton=document.getElementById("countryProfileListToggle");
  const chartButton=document.getElementById("countryProfileChartToggle");
  const setView=view=>{
    const isList=view==="list";
    listView.hidden=!isList;
    chartView.hidden=isList;
    listButton.classList.toggle("is-active",isList);
    chartButton.classList.toggle("is-active",!isList);
    listButton.setAttribute("aria-pressed",String(isList));
    chartButton.setAttribute("aria-pressed",String(!isList));
  };
  listButton.onclick=()=>setView("list");
  chartButton.onclick=()=>setView("chart");
  setView("list");

  modal.hidden=false;
  document.body.classList.add("profile-modal-open");
  document.getElementById("countryProfileClose").focus();
}

function closeCountryProfile(){
  const modal=document.getElementById("countryProfileModal");
  if(!modal||modal.hidden) return;
  modal.hidden=true;
  document.body.classList.remove("profile-modal-open");
}


const PROFILE_FLAG_CODES = {
  barbados: "bb",
  britain: "gb",
  wales: "gb-wls",
  england: "gb-eng",
  scotland: "gb-sct",
  ireland: "ie",
  netherlands: "nl"
};

function getDriverProfileRole(name) {
  const normalized = String(name || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  if (normalized === "evthelegend" || normalized === "evthelegend46") {
    return "TIKTOK HEAD MODERATOR";
  }
  if (["turbojg123", "rocaf1", "alexgaitor", "hazzk81"].includes(normalized)) {
    return "TIKTOK MODERATOR";
  }
  return "";
}

function openDriverProfile(driver) {
  const modal = document.getElementById("driverProfileModal");
  if (!modal) return;

  const country = driver.country || "";
  const flagCode = PROFILE_FLAG_CODES[country];
  const flag = document.getElementById("profileFlag");
  flag.replaceChildren();
  if (flagCode) {
    const image = document.createElement("img");
    image.src = `https://flagcdn.com/${flagCode}.svg`;
    image.alt = country + " flag";
    image.width = 48;
    image.height = 32;
    image.draggable = false;
    flag.appendChild(image);
  } else {
    const initials = document.createElement("span");
    initials.className = "profile-initials";
    initials.textContent = String(driver.name || "?").trim().slice(0, 2).toUpperCase();
    initials.setAttribute("aria-hidden", "true");
    flag.appendChild(initials);
  }

  document.getElementById("profileName").textContent = driver.name || "Driver";

  const roleBadge = document.getElementById("profileRoleBadge");
  const driverRole = getDriverProfileRole(driver.name);
  if (roleBadge) {
    roleBadge.textContent = driverRole;
    roleBadge.hidden = !driverRole;
    roleBadge.classList.toggle("is-head-moderator", driverRole === "TIKTOK HEAD MODERATOR");
  }

  const partnerBadge = document.getElementById("profilePartnerBadge");
  const isVitesseOwner = String(driver.name || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "") === "hazzk81";
  if (partnerBadge) {
    partnerBadge.hidden = !isVitesseOwner;
  }

  const numberBadge = document.getElementById("profileDriverNumber");
  const driverNumber = String(driver.driverNumber ?? "").trim();
  if (numberBadge) {
    numberBadge.textContent = driverNumber
      ? (driverNumber.startsWith("#") ? driverNumber : "#" + driverNumber)
      : "";
    numberBadge.hidden = !driverNumber;
    numberBadge.setAttribute("aria-label", driverNumber ? "Driver number " + driverNumber.replace(/^#/, "") : "");
  }
  document.getElementById("profileCountry").textContent =
    country ? country.charAt(0).toUpperCase() + country.slice(1) : "Nationality not added";
  document.getElementById("profileChampionshipCount").textContent =
    String(Math.max(0, Number(driver.wins) || 0));
  document.getElementById("profileChampionshipLabel").textContent =
    Number(driver.wins) === 1 ? "CHAMPIONSHIP WIN" : "CHAMPIONSHIP WINS";

  const fields = [
    ["profilePlatform", driver.platform],
    ["profileF1Team", driver.favouriteF1Team],
    ["profileF1Driver", driver.favouriteF1Driver],
    ["profileFootballTeam", driver.favouriteFootballTeam]
  ];
  fields.forEach(([id, value]) => {
    document.getElementById(id).textContent =
      value && String(value).trim() ? String(value).trim() : "Not added yet";
  });

  modal.hidden = false;
  document.body.classList.add("profile-modal-open");
  document.getElementById("driverProfileClose").focus();
}

function closeDriverProfile() {
  const modal = document.getElementById("driverProfileModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("profile-modal-open");
}

document.addEventListener("click", event => {
  if (event.target.closest("#driverProfileClose")) closeDriverProfile();
  if (event.target.id === "driverProfileModal") closeDriverProfile();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeDriverProfile();
});

document.addEventListener("click",event=>{
  if(event.target.closest("#countryProfileClose")||event.target.id==="countryProfileModal") closeCountryProfile();
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape") closeCountryProfile();
});


/* Hosted race events archive and results modal. */
const HOSTED_SESSION_TYPES = [
  {key:"sprintQualifying", aliases:["sprint_qualifying","sprint-qualifying"], label:"Sprint Qualifying"},
  {key:"sprint", aliases:[], label:"Sprint"},
  {key:"qualifying", aliases:["quali"], label:"Qualifying"},
  {key:"race", aliases:["grandPrix"], label:"Race"}
];
let hostedRaceEvents = [];
let activeHostedEvent = null;

function getHostedSession(event, sessionType) {
  const sessions = event && event.sessions && typeof event.sessions === "object" ? event.sessions : {};
  for (const key of [sessionType.key, ...sessionType.aliases]) {
    if (Object.prototype.hasOwnProperty.call(sessions, key)) return sessions[key];
  }
  return null;
}

function renderHostedEvents(events) {
  const grid = document.getElementById("hostedEventsGrid");
  const count = document.getElementById("hostedEventsCount");
  if (!grid || !count) return;
  grid.replaceChildren();

  if (!Array.isArray(events) || events.length === 0) {
    count.textContent = "0 EVENTS";
    const empty = document.createElement("div");
    empty.className = "hosted-events-empty";
    const heading = document.createElement("strong");
    heading.textContent = "The archive is ready";
    const detail = document.createElement("span");
    detail.textContent = "Hosted events will appear here once their event details and results have been added.";
    empty.append(heading, detail);
    grid.appendChild(empty);
    return;
  }

  count.textContent = events.length + (events.length === 1 ? " EVENT" : " EVENTS");
  events.forEach((event, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hosted-event-card";
    button.dataset.hostedEventIndex = String(index);

    const top = document.createElement("div");
    top.className = "hosted-event-card-top";
    const date = document.createElement("span");
    date.className = "hosted-event-date";
    date.textContent = event.date || "Date not added";
    const number = document.createElement("span");
    number.className = "hosted-event-index";
    number.textContent = String(index + 1).padStart(2, "0");
    top.append(date, number);

    const title = document.createElement("strong");
    title.className = "hosted-event-title";
    title.textContent = event.title || "Hosted race event";
    const track = document.createElement("span");
    track.className = "hosted-event-track";
    track.textContent = event.track || "Circuit not added";

    const pills = document.createElement("span");
    pills.className = "hosted-event-session-pills";
    const sessions = HOSTED_SESSION_TYPES.filter(type => getHostedSession(event, type));
    sessions.forEach(type => {
      const pill = document.createElement("span");
      pill.textContent = type.label;
      pills.appendChild(pill);
    });
    if (!sessions.length) {
      const pill = document.createElement("span");
      pill.textContent = "Results pending";
      pills.appendChild(pill);
    }

    const footer = document.createElement("span");
    footer.className = "hosted-event-card-footer";
    footer.append(document.createTextNode("VIEW EVENT RESULTS"));

    button.append(top, title, track, pills, footer);
    grid.appendChild(button);
  });
}

function openHostedEvent(event) {
  const modal = document.getElementById("hostedEventModal");
  if (!modal) return;
  activeHostedEvent = event;
  document.getElementById("hostedEventModalTitle").textContent = event.title || "Hosted race event";
  const meta = [event.track, event.date, event.game].filter(Boolean);
  document.getElementById("hostedEventModalMeta").textContent = meta.join(" · ") || "Event details not added yet";
  renderHostedEventTabs(event);
  modal.hidden = false;
  document.body.classList.add("profile-modal-open");
  document.getElementById("hostedEventClose").focus();
}

function closeHostedEvent() {
  const modal = document.getElementById("hostedEventModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("profile-modal-open");
  activeHostedEvent = null;
}

function renderHostedEventTabs(event, preferredKey) {
  const tabs = document.getElementById("hostedEventTabs");
  const content = document.getElementById("hostedEventResults");
  if (!tabs || !content) return;
  tabs.replaceChildren();
  content.replaceChildren();

  const available = HOSTED_SESSION_TYPES.filter(type => getHostedSession(event, type) !== null);
  if (!available.length) {
    const empty = document.createElement("div");
    empty.className = "hosted-event-results-empty";
    empty.textContent = "Qualifying and race results have not been added for this event yet.";
    content.appendChild(empty);
    return;
  }

  const active = available.find(type => type.key === preferredKey)
    || available.find(type => type.key === "race")
    || available.find(type => type.key === "qualifying")
    || available[0];

  available.forEach(type => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hosted-event-tab" + (type.key === active.key ? " is-active" : "");
    button.role = "tab";
    button.setAttribute("aria-selected", type.key === active.key ? "true" : "false");
    button.textContent = type.label;
    button.addEventListener("click", () => renderHostedEventTabs(event, type.key));
    tabs.appendChild(button);
  });

  renderHostedSessionResults(event, active);
}

function renderHostedSessionResults(event, sessionType) {
  const container = document.getElementById("hostedEventResults");
  if (!container) return;
  container.replaceChildren();

  const session = getHostedSession(event, sessionType) || {};
  const results = Array.isArray(session.results) ? session.results : [];
  const isQualifyingSession = sessionType.key === "qualifying" || sessionType.key === "sprintQualifying";
  if (!results.length) {
    const empty = document.createElement("div");
    empty.className = "hosted-event-results-empty";
    empty.textContent = "No " + sessionType.label.toLowerCase() + " results have been added yet.";
    container.appendChild(empty);
    return;
  }

  const wrap = document.createElement("div");
  wrap.className = "hosted-event-table-wrap";
  const table = document.createElement("table");
  table.className = "hosted-event-results-table";
  const isRaceSession = sessionType.key === "race";
  const isSprintSession = sessionType.key === "sprint";
  const keys = [
    {key:"position", aliases:["pos","place"], label:"POSITION", show:true},
    {key:"driver", aliases:["name","driverName"], label:"NAME", show:true},
    {key:"team", aliases:["constructor"], label:"TEAM", show:true},
    {key:"points", aliases:["pts"], label:"POINTS", show:!isQualifyingSession && (isRaceSession || isSprintSession)},
    {key:"status", aliases:[], label:"STATUS", show:isRaceSession}
  ].filter(column => column.show);

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  keys.forEach(column => {
    const th = document.createElement("th");
    th.textContent = column.label;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  results.slice().sort((left, right) =>
    Number(left.position ?? left.pos ?? left.place ?? 999) - Number(right.position ?? right.pos ?? right.place ?? 999)
  ).forEach(result => {
    const row = document.createElement("tr");
    keys.forEach(column => {
      const td = document.createElement("td");
      let value = result[column.key];
      if (value === undefined || value === null || value === "") {
        for (const alias of column.aliases) {
          if (result[alias] !== undefined && result[alias] !== null && result[alias] !== "") {
            value = result[alias];
            break;
          }
        }
      }
      td.textContent = value === undefined || value === null || value === "" ? "—" : String(value);
      if (column.key === "position") td.className = "hosted-event-position";
      if (column.key === "driver") td.className = "hosted-event-driver-cell";
      row.appendChild(td);
    });
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);
  container.appendChild(wrap);

  if (session.note) {
    const note = document.createElement("p");
    note.className = "hosted-event-session-note";
    note.textContent = String(session.note);
    container.appendChild(note);
  }
}

// Delegate event-card clicks from the archive container because cards are rendered asynchronously.
function setupHostedEventCardClicks() {
  const grid = document.getElementById("hostedEventsGrid");
  if (!grid || grid.dataset.clickHandlerReady === "true") return;
  grid.dataset.clickHandlerReady = "true";
  grid.addEventListener("click", event => {
    const card = event.target instanceof Element ? event.target.closest("button.hosted-event-card") : null;
    if (!card || !grid.contains(card)) return;
    event.preventDefault();
    const index = Number(card.dataset.hostedEventIndex);
    const selectedEvent = hostedRaceEvents[index];
    if (selectedEvent) openHostedEvent(selectedEvent);
  });
}

async function refreshHostedEvents() {
  const grid = document.getElementById("hostedEventsGrid");
  if (!grid) return;
  try {
    const response = await fetch("./hosted-events.json?ts=" + Date.now(), {cache:"no-store"});
    if (!response.ok) throw new Error("Hosted events unavailable");
    const raw = await response.text();
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      // Recover common manual-edit mistakes in this pretty-printed JSON file.
      const lines = raw.split("\n");
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < lines.length - 1; i++) {
          if (/,\s*$/.test(lines[i]) && /^\s*[}\]]/.test(lines[i + 1])) {
            lines[i] = lines[i].replace(/,\s*$/, "");
          }
        }
        for (let i = 0; i < lines.length - 1; i++) {
          const current = lines[i].trim();
          const next = lines[i + 1].trim();
          if (!current || !next || current.endsWith(",") || current.endsWith("{") || current.endsWith("[")) continue;
          if (/^"[^"]+"\s*:/.test(next) || (next.startsWith("{") && current.endsWith("}"))) {
            lines[i] = lines[i].replace(/\s*$/, "") + ",";
          }
        }
      }
      data = JSON.parse(lines.join("\n"));
    }
    // Parse the displayed UK-style dates explicitly, then keep event cards and their click indexes in chronological order.
    const monthIndex = {january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11};
    const eventDateValue = event => {
      const match = String(event.date || "").trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
      if (!match || monthIndex[match[2].toLowerCase()] === undefined) return Number.MAX_SAFE_INTEGER;
      return Date.UTC(Number(match[3]), monthIndex[match[2].toLowerCase()], Number(match[1]));
    };
    hostedRaceEvents = Array.isArray(data.events) ? data.events.slice() : [];
    hostedRaceEvents.sort((a,b) => eventDateValue(a) - eventDateValue(b) || String(a.title || "").localeCompare(String(b.title || "")));
    renderHostedEvents(hostedRaceEvents);
  } catch {
    renderHostedEvents([]);
    const grid = document.getElementById("hostedEventsGrid");
    const empty = grid && grid.querySelector(".hosted-events-empty");
    if (empty) empty.lastChild.textContent = "The hosted-race archive could not be loaded. Please try again later.";
  }
}

document.addEventListener("click", event => {
  if (event.target.closest("#hostedEventClose") || event.target.id === "hostedEventModal") closeHostedEvent();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeHostedEvent();
});
setupHostedEventCardClicks();
refreshHostedEvents();

function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const siteNav = document.getElementById("nav");
const mobileNavToggle = document.getElementById("menuToggle");
const f126Dropdown = document.getElementById("f126Dropdown");
const f126Toggle = document.getElementById("f126Toggle");
const f126Menu = document.getElementById("f126Menu");

function closeF126Dropdown() {
  if (!f126Dropdown || !f126Toggle || !f126Menu) return;
  f126Dropdown.classList.remove("open");
  f126Toggle.setAttribute("aria-expanded", "false");
  f126Menu.hidden = true;
}

if (mobileNavToggle && siteNav) {
  mobileNavToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
    closeF126Dropdown();
  });
}

if (f126Toggle && f126Dropdown && f126Menu) {
  f126Toggle.addEventListener("click", () => {
    const isOpen = f126Toggle.getAttribute("aria-expanded") === "true";
    f126Dropdown.classList.toggle("open", !isOpen);
    f126Toggle.setAttribute("aria-expanded", String(!isOpen));
    f126Menu.hidden = isOpen;
  });
}

document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => {
  siteNav.classList.remove("open");
  closeF126Dropdown();
}));

document.addEventListener("click", event => {
  if (f126Dropdown && !f126Dropdown.contains(event.target)) closeF126Dropdown();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeF126Dropdown();
});

loadSharedChampionshipDrivers().then(() => renderLeaderboard());

// Penrose Cup: six weekly event nights, starting 1 November 2026 at 20:00 UK time.
// Open the shared driver profile from any Penrose Cup roster button.
document.querySelectorAll(".penrose-driver[data-driver]").forEach(button => {
  button.addEventListener("click", () => {
    const requestedName = String(button.dataset.driver || "").trim().toLowerCase();
    const driver = getDrivers().find(entry =>
      String(entry.name || "").trim().toLowerCase() === requestedName
    );
    if (driver) openDriverProfile(driver);
  });
});

// Penrose Cup results: shared with driver profile cards as well as the results section.
let penroseCupData = null;
async function refreshPenroseResults() {
  const list = document.getElementById("penroseResultsRounds");
  const group = document.getElementById("penroseGroupStatus");
  const summary = document.getElementById("penroseResultsSummary");
  if (!list || !group || !summary) return;

  try {
    // Keep a complete local snapshot so the results remain visible if the JSON request fails.
    const fallbackData = {
  "competition": "Penrose Cup",
  "group": "Group A",
  "groupStatus": "Group A confirmed",
  "updatedAt": "2026-11-19",
  "rounds": [
    {
      "week": 1,
      "name": "Placement Round",
      "status": "complete",
      "statusLabel": "Official results confirmed · Group A",
      "finish": null,
      "points": null,
      "result": null,
      "notes": "evthelegend46 crossed the line in P12, but following a stewards' investigation was demoted to p14 following a 5 seconds time penalty, promoting DannyMacF1 from P13 to P12.",
      "drivers": [
        {
          "name": "chronic-teziq",
          "qualifying": 4,
          "finish": 6,
          "points": null
        },
        {
          "name": "Roca F1",
          "qualifying": 9,
          "finish": 10,
          "points": null
        },
        {
          "name": "DannyMacF1",
          "qualifying": 16,
          "finish": 12,
          "points": null
        },
        {
          "name": "evthelegend46",
          "qualifying": 15,
          "finish": 14,
          "points": null
        }
      ],
      "venue": "Spanish Grand Prix",
      "date": "1st November 2026"
    },
    {
      "week": 2,
      "name": "Group Race 1",
      "status": "complete",
      "statusLabel": "Official results recorded · Group A",
      "finish": null,
      "points": 54,
      "result": null,
      "notes": "",
      "drivers": [
        {
          "name": "chronic-teziq",
          "qualifying": 15,
          "finish": 4,
          "points": 22
        },
        {
          "name": "Roca F1",
          "qualifying": 16,
          "finish": 8,
          "points": 14
        },
        {
          "name": "DannyMacF1",
          "qualifying": 8,
          "finish": 9,
          "points": 12
        },
        {
          "name": "wdonn",
          "qualifying": 14,
          "finish": 12,
          "points": 6
        }
      ],
      "venue": "Mexican Grand Prix",
      "date": "8th November 2026"
    },
    {
      "week": 3,
      "name": "Group Race 2",
      "status": "complete",
      "statusLabel": "Official results recorded · Group A",
      "finish": null,
      "points": 46,
      "result": null,
      "notes": "Group A Race 2 results updated following the revised classification.",
      "venue": "Brazilian Grand Prix",
      "date": "15th November 2026",
      "drivers": [
        {
          "name": "Roca F1",
          "qualifying": 11,
          "finish": 4,
          "points": 22
        },
        {
          "name": "DannyMacF1",
          "qualifying": 9,
          "finish": 8,
          "points": 14
        },
        {
          "name": "chronic-teziq",
          "qualifying": 1,
          "finish": 13,
          "points": 4
        },
        {
          "name": "wdonn",
          "qualifying": 13,
          "finish": 12,
          "points": 6
        }
      ]
    },
    {
      "week": 4,
      "name": "Knockout",
      "status": "complete",
      "statusLabel": "Official results recorded · Knockout",
      "finish": null,
      "points": 26,
      "result": null,
      "notes": "Knockout round results recorded.",
      "drivers": [
        {
          "name": "DannyMacF1",
          "qualifying": 17,
          "finish": 10,
          "points": 11
        },
        {
          "name": "evthelegend46",
          "qualifying": 16,
          "finish": 12,
          "points": 9
        },
        {
          "name": "[AERT] Max Lorrai",
          "qualifying": 11,
          "finish": "DNF",
          "points": 0
        },
        {
          "name": "zchxq",
          "qualifying": 5,
          "finish": 15,
          "points": 6
        }
      ]
    },
    {
      "week": 5,
      "name": "Semi-Final",
      "status": "conditional",
      "statusLabel": "Subject to progression",
      "finish": null,
      "points": null,
      "result": null,
      "notes": ""
    },
    {
      "week": 6,
      "name": "Group Final",
      "status": "conditional",
      "statusLabel": "Subject to qualification",
      "finish": null,
      "points": null,
      "result": null,
      "notes": ""
    }
  ],
  "groupStandings": {
    "title": "Group A — Group Stage Standings",
    "group": "Group A",
    "roundStatus": "GREEN — ROUND 1 FINAL",
    "round2Status": "GREEN — ROUND 2 FINAL",
    "roundsFinal": true,
    "qualificationLine": 10,
    "eliminatedCount": 6,
    "teams": [
      {
        "position": 1,
        "name": "Nordlys Racing",
        "r1": 85,
        "r2": 111,
        "penalty": null,
        "total": 196,
        "status": "qualified"
      },
      {
        "position": 2,
        "name": "Crash bandi******",
        "r1": 80,
        "r2": 77,
        "penalty": null,
        "total": 157,
        "status": "qualified"
      },
      {
        "position": 3,
        "name": "APEX WORLD SERIES",
        "r1": 86,
        "r2": 68,
        "penalty": null,
        "total": 154,
        "status": "qualified"
      },
      {
        "position": 4,
        "name": "The Bad Boys",
        "r1": 35,
        "r2": 95,
        "penalty": null,
        "total": 130,
        "status": "qualified"
      },
      {
        "position": 5,
        "name": "PTX Racing Series",
        "r1": 75,
        "r2": 46,
        "penalty": null,
        "total": 121,
        "status": "qualified"
      },
      {
        "position": 6,
        "name": "Shake Dat Haas",
        "r1": 48,
        "r2": 65,
        "penalty": null,
        "total": 113,
        "status": "qualified"
      },
      {
        "position": 7,
        "name": "Supreme Racing",
        "r1": 69,
        "r2": 42,
        "penalty": null,
        "total": 111,
        "status": "qualified"
      },
      {
        "position": 8,
        "name": "Vitesse Racing League",
        "r1": 12,
        "r2": 102,
        "penalty": -4,
        "total": 110,
        "status": "qualified"
      },
      {
        "position": 9,
        "name": "Dykons Racing Team",
        "r1": 73,
        "r2": 32,
        "penalty": null,
        "total": 105,
        "status": "qualified"
      },
      {
        "position": 10,
        "name": "TTDM Racing",
        "r1": 54,
        "r2": 48,
        "penalty": null,
        "total": 102,
        "status": "qualified",
        "highlight": true
      },
      {
        "position": 11,
        "name": "Vamoria E-Sports",
        "r1": 65,
        "r2": 34,
        "penalty": null,
        "total": 99,
        "status": "eliminated"
      },
      {
        "position": 12,
        "name": "Realistic Racing League",
        "r1": 43,
        "r2": 37,
        "penalty": null,
        "total": 80,
        "status": "eliminated"
      },
      {
        "position": 13,
        "name": "Dubby Sim Racing Team",
        "movement": "up",
        "r1": 18,
        "r2": 41,
        "penalty": null,
        "total": 59,
        "status": "eliminated"
      },
      {
        "position": 14,
        "name": "Quantum Racing League",
        "movement": "down",
        "r1": 42,
        "r2": 30,
        "penalty": -15,
        "total": 57,
        "status": "eliminated"
      },
      {
        "position": 15,
        "name": "Zypher eSports Team",
        "r1": 20,
        "r2": 46,
        "penalty": -19,
        "total": 47,
        "status": "eliminated"
      },
      {
        "position": 16,
        "name": "SFR F1 league",
        "r1": 0,
        "r2": 16,
        "penalty": -16,
        "total": 0,
        "status": "eliminated"
      }
    ]
  }
};
    let data = fallbackData;
    try {
      const response = await fetch("./penrose-results.json?ts=" + Date.now(), {cache: "no-store"});
      if (response.ok) {
        const remoteData = await response.json();
        if (remoteData && Array.isArray(remoteData.rounds)) data = remoteData;
      }
    } catch (fetchError) {
      console.warn("Using the built-in Penrose results snapshot because the results file could not be fetched.", fetchError);
    }
    penroseCupData = data;
    group.textContent = data.group || data.groupStatus || "To be confirmed after placement";

    const rounds = Array.isArray(data.rounds) ? data.rounds : [];
    list.replaceChildren();
    const recorded = rounds.filter(round =>
      round.status === "complete" ||
      round.finish !== null && round.finish !== undefined ||
      round.points !== null && round.points !== undefined ||
      Boolean(round.result)
    ).length;

    summary.textContent = recorded
      ? recorded + " of " + rounds.length + " round" + (rounds.length === 1 ? "" : "s") + " with results recorded"
      : "No race results recorded yet.";

    // Build the standings from the seven-driver Penrose Cup roster and all completed round results.
    const rosterNames = ["DannyMacF1", "evthelegend46", "Roca F1", "chronic-teziq", "zchxq", "Wdonn", "[AERT] Max Lorrai"];
    const standings = new Map(rosterNames.map(name => [name.toLowerCase(), {name, races: 0, finishTotal: 0, finishCount: 0, points: 0}]));
    rounds.forEach(round => {
      if (round.status !== "complete" || !Array.isArray(round.drivers)) return;
      round.drivers.forEach(driver => {
        const name = String(driver.name || "").trim();
        if (!name) return;
        const key = name.toLowerCase();
        if (!standings.has(key)) standings.set(key, {name, races: 0, finishTotal: 0, finishCount: 0, points: 0});
        const entry = standings.get(key);
        if (driver.finish !== null && driver.finish !== undefined && driver.finish !== "") {
          entry.races += 1;
          const classifiedFinish = Number(driver.finish);
          if (Number.isFinite(classifiedFinish) && classifiedFinish > 0) { entry.finishTotal += classifiedFinish; entry.finishCount += 1; }
        }
        if (driver.points !== null && driver.points !== undefined && driver.points !== "") {
          entry.points += Number(driver.points) || 0;
        }
      });
    });
    const standingsBody = document.getElementById("penroseDriverStandings");
    if (standingsBody) {
      standingsBody.replaceChildren();
      [...standings.values()]
        .sort((a, b) => b.points - a.points || b.races - a.races || a.name.localeCompare(b.name))
        .forEach((driver, index) => {
          const row = document.createElement("tr");
          const position = document.createElement("td");
          position.className = "penrose-standings-position";
          position.textContent = String(index + 1).padStart(2, "0");
          const name = document.createElement("th");
          name.scope = "row";
          name.textContent = driver.name;
          const races = document.createElement("td");
          races.textContent = String(driver.races);
          const average = document.createElement("td");
          average.className = "penrose-standings-average";
          average.textContent = driver.finishCount ? (driver.finishTotal / driver.finishCount).toFixed(1) : "—";
          const points = document.createElement("td");
          points.className = "penrose-standings-points";
          points.textContent = String(driver.points);
          row.append(position, name, races, average, points);
          standingsBody.appendChild(row);
        });
    }

    rounds.forEach(round => {
      const item = document.createElement("li");
      const status = String(round.status || "pending").toLowerCase().replace(/[^a-z0-9-]/g, "");
      item.className = "penrose-result-row penrose-result-" + status;

      const week = document.createElement("span");
      week.className = "penrose-result-week";
      week.textContent = "WEEK " + String(round.week ?? "—");

      const info = document.createElement("div");
      info.className = "penrose-result-round";
      const title = document.createElement("strong");
      title.textContent = round.name || "Race round";
      info.appendChild(title);
      if (round.venue) {
        const venue = document.createElement("small");
        venue.className = "penrose-result-venue";
        venue.textContent = String(round.venue);
        info.appendChild(venue);
      }
      if (round.date) {
        const date = document.createElement("small");
        date.className = "penrose-result-date";
        date.textContent = String(round.date);
        info.appendChild(date);
      }
      const state = document.createElement("span");
      state.className = "penrose-result-state";
      state.textContent = round.statusLabel || (status === "complete" ? "Result recorded" : "Awaiting update");
      info.appendChild(state);
      if (round.result) {
        const outcome = document.createElement("span");
        outcome.className = "penrose-result-outcome";
        outcome.textContent = String(round.result);
        info.appendChild(outcome);
      }
      if (round.notes) {
        const note = document.createElement("small");
        note.className = "penrose-result-note";
        note.textContent = String(round.notes);
        info.appendChild(note);
      }

      const roundPoints = round.points !== null && round.points !== undefined
        ? Number(round.points)
        : Array.isArray(round.drivers) && round.drivers.some(driver => driver.points !== null && driver.points !== undefined)
          ? round.drivers.reduce((total, driver) => total + (Number(driver.points) || 0), 0)
          : null;
      if (roundPoints !== null && Number.isFinite(roundPoints)) {
        const total = document.createElement("div");
        total.className = "penrose-team-points-total";
        const label = document.createElement("span");
        label.textContent = "TEAM POINTS";
        const value = document.createElement("strong");
        value.textContent = String(roundPoints) + " PTS";
        total.append(label, value);
        info.appendChild(total);
      }

      if (Array.isArray(round.drivers) && round.drivers.length) {
        const driverResults = document.createElement("div");
        driverResults.className = "penrose-driver-results";
        round.drivers.slice().sort((a, b) => {
          const finishA = Number(a.finish);
          const finishB = Number(b.finish);
          const classifiedA = Number.isFinite(finishA) && finishA > 0;
          const classifiedB = Number.isFinite(finishB) && finishB > 0;
          if (classifiedA && classifiedB) return finishA - finishB;
          if (classifiedA) return -1;
          if (classifiedB) return 1;
          return 0;
        }).forEach(driver => {
          const row = document.createElement("div");
          row.className = "penrose-driver-result";
          const name = document.createElement("strong");
          name.textContent = String(driver.name || "Driver");
          const makePosition = (label, position, kind) => {
            const metric = document.createElement("span");
            metric.className = "penrose-driver-position penrose-driver-position-" + kind;
            const heading = document.createElement("small");
            heading.textContent = label;
            const value = document.createElement("b");
            value.textContent = position === null || position === undefined || position === "" ? "—" : (String(position).toUpperCase() === "DNF" ? "DNF" : "P" + position);
            metric.append(heading, value);
            return metric;
          };
          row.classList.toggle("has-points", driver.points !== null && driver.points !== undefined && driver.points !== "");
          row.append(name, makePosition("QUALIFYING", driver.qualifying, "quali"), makePosition("RACE", driver.finish, "race"));
          if (driver.points !== null && driver.points !== undefined && driver.points !== "") {
            const points = document.createElement("span");
            points.className = "penrose-driver-position penrose-driver-position-points";
            const heading = document.createElement("small");
            heading.textContent = "POINTS";
            const value = document.createElement("b");
            value.textContent = String(driver.points);
            points.append(heading, value);
            row.appendChild(points);
          }
          driverResults.appendChild(row);
        });
        info.appendChild(driverResults);
      }

      item.append(week, info);
      list.appendChild(item);

      // Insert the Group A standings as native website-themed team cards after Group Race 2.
      if (Number(round.week) === 3 && data.groupStandings) {
        const standings = data.groupStandings;
        const panel = document.createElement("li");
        panel.className = "penrose-group-standings-item";
        const card = document.createElement("section");
        card.className = "penrose-group-standings";
        card.setAttribute("aria-label", standings.title || "Group standings");

        const heading = document.createElement("div");
        heading.className = "penrose-group-standings-heading";
        const headingCopy = document.createElement("div");
        const kicker = document.createElement("span");
        kicker.className = "penrose-group-kicker";
        kicker.textContent = "PENROSE CUP · GROUP A";
        const headingTitle = document.createElement("h3");
        headingTitle.textContent = "GROUP STANDINGS";
        headingCopy.append(kicker, headingTitle);
        const qualificationBadge = document.createElement("span");
        qualificationBadge.className = "penrose-group-qualification-badge";
        qualificationBadge.textContent = "TOP " + String(standings.qualificationLine || 10) + " QUALIFY";
        heading.append(headingCopy, qualificationBadge);

        const statusRow = document.createElement("div");
        statusRow.className = "penrose-group-status-row";
        [standings.roundStatus, standings.round2Status].filter(Boolean).forEach((label, index) => {
          const badge = document.createElement("span");
          badge.className = "penrose-group-final-badge";
          badge.textContent = "R" + (index + 1) + " · FINAL";
          statusRow.appendChild(badge);
        });
        const summary = document.createElement("p");
        summary.className = "penrose-group-summary";
        summary.textContent = "Both group rounds are final. The top " + String(standings.qualificationLine || 10) + " teams progress to the knockout; " + String(standings.eliminatedCount || 0) + " teams are eliminated.";

        const listTeams = document.createElement("div");
        listTeams.className = "penrose-group-team-list";
        const appendSection = label => {
          const section = document.createElement("div");
          section.className = "penrose-group-section-label";
          section.textContent = label;
          listTeams.appendChild(section);
        };
        (standings.teams || []).forEach((team, index) => {
          if (index === 0) appendSection("QUALIFIED FOR THE KNOCKOUT");
          if (index === Number(standings.qualificationLine || 10)) appendSection("ELIMINATED");
          const teamCard = document.createElement("article");
          teamCard.className = "penrose-group-team-card" +
            (team.status === "qualified" ? " is-qualified" : " is-eliminated") +
            (team.highlight ? " is-our-team" : "") +
            (team.name === "Vitesse Racing League" ? " is-partner" : "");
          const identity = document.createElement("div");
          identity.className = "penrose-group-team-identity";
          const position = document.createElement("span");
          position.className = "penrose-group-team-position";
          position.textContent = String(team.position).padStart(2, "0");
          const nameWrap = document.createElement("div");
          nameWrap.className = "penrose-group-team-name-wrap";
          const teamName = document.createElement(team.name === "Vitesse Racing League" ? "a" : "strong");
          teamName.className = "penrose-group-team-name";
          teamName.textContent = team.name;
          if (team.name === "Vitesse Racing League") {
            teamName.href = "#partners";
            teamName.setAttribute("aria-label", "Vitesse Racing League — view official partners");
          }
          const status = document.createElement("small");
          status.className = "penrose-group-team-status";
          status.textContent = team.highlight ? "OUR TEAM · KNOCKOUT QUALIFIED" : team.status === "qualified" ? "QUALIFIED" : "ELIMINATED";
          nameWrap.appendChild(teamName);
          if (team.name === "Vitesse Racing League") {
            const partnerTag = document.createElement("span");
            partnerTag.className = "penrose-group-partner-tag";
            partnerTag.textContent = "OFFICIAL PARTNER";
            nameWrap.appendChild(partnerTag);
          }
          nameWrap.appendChild(status);
          identity.append(position, nameWrap);

          const metrics = document.createElement("div");
          metrics.className = "penrose-group-team-metrics";
          [["R1",team.r1],["R2",team.r2],["PP",team.penalty],["TOTAL",team.total]].forEach(([label,value]) => {
            const metric = document.createElement("div");
            metric.className = "penrose-group-team-metric" + (label === "TOTAL" ? " is-total" : "") + (label === "PP" && Number(value) < 0 ? " has-penalty" : "");
            const metricLabel = document.createElement("span");
            metricLabel.textContent = label;
            const metricValue = document.createElement("strong");
            metricValue.textContent = label === "PP" ? (value === null || value === undefined ? "—" : String(value)) : String(value ?? "—");
            metric.append(metricLabel, metricValue);
            metrics.appendChild(metric);
          });
          teamCard.append(identity, metrics);
          listTeams.appendChild(teamCard);
        });
        card.append(heading, statusRow, summary, listTeams);
        panel.appendChild(card);
        list.appendChild(panel);
      }
    });

    if (!rounds.length) {
      const empty = document.createElement("li");
      empty.className = "penrose-results-empty";
      empty.textContent = "Race rounds will appear here when the schedule is confirmed.";
      list.appendChild(empty);
    }
  } catch {
    summary.textContent = "Results tracker temporarily unavailable.";
  }
}
refreshPenroseResults();

// Optional local demo admin: open admin.html. Changes are stored only in this browser.


// LIVE banner: reads status.json and only shows the banner when live is explicitly true.
// Poll the GitHub Pages status file. The banner remains hidden unless LIVE is explicitly confirmed.
async function refreshLiveBanner(){
  const banner=document.getElementById("liveBanner");
  if(!banner)return;
  try{
    const response=await fetch("./status.json?ts="+Date.now(),{cache:"no-store"});
    if(!response.ok)throw new Error("Status unavailable");
    const status=await response.json();
    banner.hidden=status.live!==true;
  }catch{
    banner.hidden=true;
  }
}
refreshLiveBanner();
setInterval(refreshLiveBanner,60000);

// Pro Clubs: display the latest data snapshot generated by the GitHub Actions workflow.
function safeText(value){return String(value ?? '—')}
function renderProClubs(data){
  const message=document.getElementById('clubStatusMessage');
  const statsEl=document.getElementById('clubStats');
  const squadRows=document.getElementById('squadRows');
  const squadCount=document.getElementById('squadCount');
  const resultsEl=document.getElementById('recentResults');
  const updatedEl=document.getElementById('clubUpdated');
  if(!message||!statsEl||!squadRows||!resultsEl)return;
  if(!data.configured){
    message.textContent=data.message||'Club data has not synced yet. Check the GitHub Actions workflow.';
    squadRows.innerHTML='<tr><td colspan="6">No squad data available yet.</td></tr>';
    if(squadCount)squadCount.textContent='AWAITING DATA';
    resultsEl.innerHTML='<p class="club-empty">No match data available yet.</p>';
    return;
  }
  const s=data.stats||{};
  const games=Number(s.gamesPlayed)||0,wins=Number(s.wins)||0,draws=Number(s.draws)||0,losses=Number(s.losses)||0;
  const division=Number(s.currentDivision)||0;
  const divisionLabel=division>=1&&division<=6?'Division '+division:'Division unavailable';
  message.textContent=divisionLabel;
  const divisionBadge=document.getElementById('clubDivisionBadge');
  if(divisionBadge){
    if(division>=1&&division<=6){
      divisionBadge.src='https://media.contentapi.ea.com/content/dam/eacom/fc/pro-clubs/divisioncrest'+(division+1)+'.png';
      divisionBadge.alt='EA Division '+division+' crest';
      divisionBadge.hidden=false;
    }else{
      divisionBadge.removeAttribute('src');
      divisionBadge.alt='';
      divisionBadge.hidden=true;
    }
  }
  const record=document.getElementById('clubRecordFigures');
  if(record)record.innerHTML='<strong>'+wins+'</strong><i>–</i><strong>'+draws+'</strong><i>–</i><strong>'+losses+'</strong>';
  const gamesEl=document.getElementById('clubGamesPlayed'),rateEl=document.getElementById('clubWinRate');
  if(gamesEl)gamesEl.textContent=games.toLocaleString('en-GB');
  if(rateEl)rateEl.textContent=games?(wins/games*100).toFixed(1)+'%':'—';
  const gd=(Number(s.goals)||0)-(Number(s.goalsAgainst)||0);
  const values=[['GOALS SCORED',s.goals],['GOALS CONCEDED',s.goalsAgainst],['GOAL DIFFERENCE',(gd>0?'+':'')+gd],['SKILL RATING',s.skillRating]];
  statsEl.replaceChildren();
  values.forEach(([label,value])=>{const card=document.createElement('div');card.className='club-stat';const lab=document.createElement('span');lab.textContent=label;const val=document.createElement('strong');val.textContent=value==null?'—':String(value);card.append(lab,val);statsEl.appendChild(card)});
  const matches=Array.isArray(data.matches)?data.matches.slice(0,5):[];
  resultsEl.replaceChildren();
  if(!matches.length){const empty=document.createElement('p');empty.className='club-empty';empty.textContent='EA has not returned recent league matches yet.';resultsEl.appendChild(empty)}
  matches.forEach(m=>{
    const result=String(m.result||'').toUpperCase();
    const row=document.createElement('button');row.type='button';row.className='clubhouse-match '+(result==='WIN'?'is-win':result==='LOSS'?'is-loss':'is-draw');
    row.setAttribute('aria-label','View '+safeText(m.opponent||'opponent')+' match, '+safeText(m.goals)+' to '+safeText(m.goalsAgainst));
    const badge=document.createElement('span');badge.className='clubhouse-match-outcome';badge.textContent=result==='WIN'?'W':result==='LOSS'?'L':'D';badge.setAttribute('aria-hidden','true');
    const main=document.createElement('span');main.className='clubhouse-match-main';
    const opponent=document.createElement('span');opponent.className='clubhouse-match-opponent';opponent.textContent=safeText(m.opponent||'Unknown opponent');
    const date=document.createElement('span');date.className='clubhouse-match-date';date.textContent=m.timestamp?new Date(Number(m.timestamp)*1000).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'Date unavailable';
    main.append(opponent,date);
    const score=document.createElement('strong');score.className='clubhouse-match-score';score.textContent=safeText(m.goals)+' – '+safeText(m.goalsAgainst);
    row.append(badge,main,score);row.addEventListener('click',()=>openClubMatch(m));resultsEl.appendChild(row);
  });
  const players=Array.isArray(data.players)?data.players.filter(p=>Number(p.gamesPlayed)>0).sort((a,b)=>Number(b.gamesPlayed)-Number(a.gamesPlayed)||Number(b.goals)-Number(a.goals)): [];
  squadRows.replaceChildren();
  if(!players.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=6;td.textContent='No player appearances in the latest snapshot.';tr.appendChild(td);squadRows.appendChild(tr)}
  players.forEach(p=>{
    const tr=document.createElement('tr');
    [p.name||'Unknown',p.position||'—',p.gamesPlayed??0,p.goals??0,p.assists??0,p.rating||'—'].forEach((value,index)=>{const td=document.createElement('td');td.textContent=String(value);if(index===0)td.setAttribute('scope','row');tr.appendChild(td)});
    squadRows.appendChild(tr);
  });
  if(squadCount)squadCount.textContent=players.length+' ACTIVE PLAYERS';
  if(updatedEl)updatedEl.textContent=data.updatedAt?'LAST SYNCED '+new Date(data.updatedAt).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'}):'LAST SYNC TIME UNAVAILABLE';
}
function openClubMatch(match){
  const modal=document.getElementById('clubMatchModal');
  if(!modal)return;
  const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
  const clubName='TTDM United',opponent=safeText(match.opponent||'Opponent');
  set('clubMatchDate',match.timestamp?new Date(Number(match.timestamp)*1000).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'Date unavailable');
  set('clubMatchTeamA',clubName);set('clubMatchTeamB',opponent);
  set('clubMatchGoalsA',String(match.goals??'—'));set('clubMatchGoalsB',String(match.goalsAgainst??'—'));
  set('clubMatchScorersAHeading',clubName);set('clubMatchScorersBHeading',opponent);
  const fill=(id,scorers)=>{const list=document.getElementById(id);if(!list)return;list.replaceChildren();const entries=Array.isArray(scorers)?scorers:[];if(!entries.length){const li=document.createElement('li');li.textContent='Goalscorer details unavailable';list.appendChild(li);return;}entries.forEach(scorer=>{const li=document.createElement('li');li.textContent=scorer.minute?scorer.name+' '+scorer.minute+"'":scorer.name+(Number(scorer.goals)>1?' ('+scorer.goals+')':'');list.appendChild(li)})};
  fill('clubMatchScorersA',match.clubScorers);fill('clubMatchScorersB',match.opponentScorers);
  modal.hidden=false;document.body.style.overflow='hidden';
}
(function initClubMatchModal(){
  const modal=document.getElementById('clubMatchModal'),close=document.getElementById('clubMatchClose');
  if(!modal||!close)return;
  const hide=()=>{modal.hidden=true;document.body.style.overflow=''};
  close.addEventListener('click',hide);
  modal.addEventListener('click',event=>{if(event.target===modal)hide()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.hidden)hide()});
})();
async function refreshProClubs(){
  try{const response=await fetch('./proclubs.json?ts='+Date.now(),{cache:'no-store'});if(!response.ok)throw new Error('Pro Clubs data unavailable');renderProClubs(await response.json())}
  catch{const message=document.getElementById('clubStatusMessage');if(message)message.textContent='Could not load the latest Pro Clubs snapshot. Please try again later.'}
}
refreshProClubs();

// Followers: display the latest count saved in followers.json by the scheduled workflow.
async function refreshFollowerCount(){
  const numberEl=document.getElementById('followerCount');
  const updatedEl=document.getElementById('followerUpdated');
  if(!numberEl||!updatedEl)return;
  try{
    const response=await fetch('./followers.json?ts='+Date.now(),{cache:'no-store'});
    if(!response.ok)throw new Error('Follower data unavailable');
    const data=await response.json();
    if(typeof data.followers!=='number'||!Number.isFinite(data.followers))throw new Error('No count yet');
    numberEl.textContent=new Intl.NumberFormat('en-GB').format(data.followers);
    updatedEl.textContent=data.updatedAt?'Updated '+new Date(data.updatedAt).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'}):'Latest available count';
  }catch{
    numberEl.textContent='—';
    updatedEl.textContent='Follower count temporarily unavailable';
  }
}
refreshFollowerCount();


// DannyMacF1 tier list maker. Uses the current leaderboard driver data and exports a standalone PNG.
(function initTierListMaker() {
  const modal = document.getElementById("tierListModal");
  const openButton = document.getElementById("openTierListMaker");
  const closeButton = document.getElementById("closeTierListMaker");
  const driverSelect = document.getElementById("tierListDriverSelect");
  const tierSelect = document.getElementById("tierListTierSelect");
  const titleInput = document.getElementById("tierListTitleInput");
  const board = document.getElementById("tierListBoard");
  const count = document.getElementById("tierListDriverCount");
  const status = document.getElementById("tierListStatus");
  const addButton = document.getElementById("addTierListDriver");
  const clearButton = document.getElementById("clearTierList");
  const exportButton = document.getElementById("exportTierListImage");
  const tiers = ["S", "A", "B", "C", "D", "F"];
  const tierLabels = {S:"S", A:"A", B:"B", C:"C", D:"D", F:"F"};
  let placements = [];
  let leaderboardDrivers = [];
  let draggedDriverName = "";

  if (!modal || !openButton || !driverSelect || !board) return;

  function refreshDriverOptions() {
    leaderboardDrivers = getDrivers()
      .map(driver => ({...driver, name: String(driver.name || "").trim()}))
      .filter(driver => driver.name)
      .sort((a, b) => Number(b.wins) - Number(a.wins) || a.name.localeCompare(b.name));
    const current = driverSelect.value;
    driverSelect.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select a driver…";
    driverSelect.appendChild(placeholder);
    leaderboardDrivers.forEach(driver => {
      const option = document.createElement("option");
      option.value = driver.name;
      option.textContent = driver.name + " · " + (Number(driver.wins) || 0) + " " + ((Number(driver.wins) || 0) === 1 ? "win" : "wins");
      driverSelect.appendChild(option);
    });
    if (current && leaderboardDrivers.some(driver => driver.name === current)) driverSelect.value = current;
    updateDriverOptions();
  }

  function updateDriverOptions() {
    const placedNames = new Set(placements.map(item => item.name.toLowerCase()));
    Array.from(driverSelect.options).forEach(option => {
      if (!option.value) return;
      option.disabled = placedNames.has(option.value.toLowerCase());
    });
    if (driverSelect.selectedOptions[0]?.disabled) driverSelect.value = "";
    addButton.disabled = !driverSelect.value;
  }

  function setStatus(message) {
    status.textContent = message || "";
  }

  function renderBoard() {
    board.replaceChildren();
    tiers.forEach(tier => {
      const row = document.createElement("section");
      row.className = "tier-list-row tier-list-row-" + tier.toLowerCase();
      row.dataset.tier = tier;
      row.addEventListener("dragover", event => {
        event.preventDefault();
        row.classList.add("is-drop-target");
      });
      row.addEventListener("dragleave", event => {
        if (!row.contains(event.relatedTarget)) row.classList.remove("is-drop-target");
      });
      row.addEventListener("drop", event => {
        event.preventDefault();
        row.classList.remove("is-drop-target");
        const name = event.dataTransfer?.getData("text/plain") || draggedDriverName;
        if (name) moveDriver(name, tier);
      });

      const label = document.createElement("div");
      label.className = "tier-list-row-label";
      label.textContent = tierLabels[tier];
      label.setAttribute("aria-label", tier + " tier");

      const items = document.createElement("div");
      items.className = "tier-list-row-items";
      items.dataset.tier = tier;
      const tierPlacements = placements.filter(item => item.tier === tier);
      if (!tierPlacements.length) {
        const empty = document.createElement("span");
        empty.className = "tier-list-empty";
        empty.textContent = "Drop drivers here";
        items.appendChild(empty);
      }

      tierPlacements.forEach(item => {
        const chip = document.createElement("div");
        chip.className = "tier-list-driver-chip";
        chip.draggable = true;
        chip.addEventListener("dragstart", event => {
          draggedDriverName = item.name;
          event.dataTransfer?.setData("text/plain", item.name);
          if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
        });
        chip.addEventListener("dragend", () => { draggedDriverName = ""; });

        const name = document.createElement("span");
        name.className = "tier-list-driver-chip-name";
        name.textContent = item.name;

        const move = document.createElement("select");
        move.className = "tier-list-move-select";
        move.setAttribute("aria-label", "Move " + item.name + " to another tier");
        tiers.forEach(optionTier => {
          const option = document.createElement("option");
          option.value = optionTier;
          option.textContent = optionTier;
          option.selected = optionTier === item.tier;
          move.appendChild(option);
        });
        move.addEventListener("change", () => moveDriver(item.name, move.value));

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "tier-list-remove-driver";
        remove.textContent = "×";
        remove.setAttribute("aria-label", "Remove " + item.name);
        remove.addEventListener("click", () => {
          placements = placements.filter(placement => placement.name !== item.name);
          renderBoard();
          updateDriverOptions();
          setStatus(item.name + " removed from the tier list.");
        });
        chip.append(name, move, remove);
        items.appendChild(chip);
      });

      row.append(label, items);
      board.appendChild(row);
    });
    count.textContent = placements.length + " driver" + (placements.length === 1 ? "" : "s") + " added";
  }

  function moveDriver(name, tier) {
    const placement = placements.find(item => item.name === name);
    if (!placement || !tiers.includes(tier)) return;
    placement.tier = tier;
    renderBoard();
    updateDriverOptions();
    setStatus(name + " moved to " + tier + " tier.");
  }

  function openMaker() {
    refreshDriverOptions();
    modal.hidden = false;
    document.body.classList.add("tier-list-open");
    setStatus("");
    titleInput.focus();
  }

  function closeMaker() {
    modal.hidden = true;
    document.body.classList.remove("tier-list-open");
    openButton.focus();
  }

  openButton.addEventListener("click", openMaker);
  closeButton.addEventListener("click", closeMaker);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeMaker();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeMaker();
  });
  driverSelect.addEventListener("change", updateDriverOptions);

  addButton.addEventListener("click", () => {
    const name = driverSelect.value;
    if (!name || placements.some(item => item.name.toLowerCase() === name.toLowerCase())) return;
    placements.push({name, tier: tiers.includes(tierSelect.value) ? tierSelect.value : "S"});
    renderBoard();
    updateDriverOptions();
    driverSelect.value = "";
    updateDriverOptions();
    setStatus(name + " added to " + placements[placements.length - 1].tier + " tier.");
  });


  clearButton.addEventListener("click", () => {
    placements = [];
    renderBoard();
    updateDriverOptions();
    setStatus("Tier list cleared.");
  });

  function exportPng() {
    const title = String(titleInput.value || "").trim() || "My F1 26 Driver Tier List";
    const width = 1400;
    const padding = 54;
    const titleHeight = 150;
    const rowGap = 12;
    const labelWidth = 112;
    const contentStart = padding + labelWidth + 26;
    const contentWidth = width - padding - contentStart - 20;
    const tierColours = {
      S: ["#f4c84b", "#33280a"], A: ["#57c7a3", "#092c25"],
      B: ["#5e9ee8", "#0a203c"], C: ["#a58be8", "#21143f"],
      D: ["#e5a45c", "#3c220b"], F: ["#e87986", "#3e1019"]
    };
    const layouts = tiers.map(tier => {
      const names = placements.filter(item => item.tier === tier).map(item => item.name);
      const lines = [];
      let line = [];
      let lineWidth = 0;
      names.forEach(name => {
        const measured = Math.min(name.length * 12.5 + 38, 360);
        if (line.length && lineWidth + measured + 12 > contentWidth) {
          lines.push(line);
          line = [];
          lineWidth = 0;
        }
        line.push({name, width: measured});
        lineWidth += measured + (line.length > 1 ? 12 : 0);
      });
      if (line.length) lines.push(line);
      return {tier, names, lines, height: Math.max(108, 38 + Math.max(1, lines.length) * 50)};
    });

    const height = padding * 2 + titleHeight + layouts.reduce((sum, row) => sum + row.height, 0) + rowGap * (tiers.length - 1) + 58;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setStatus("Image export is not supported in this browser.");
      return;
    }
    const background = ctx.createLinearGradient(0, 0, width, height);
    background.addColorStop(0, "#07152f");
    background.addColorStop(1, "#0d2145");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#7db8ff";
    ctx.fillRect(padding, padding, 8, 38);
    ctx.fillStyle = "#a9cfff";
    ctx.font = "800 20px Arial, sans-serif";
    ctx.fillText("DANNYMACF1 · DRIVER RANKINGS", padding + 24, padding + 27);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 48px Arial, sans-serif";
    const maxTitleWidth = width - padding * 2;
    let fittedTitle = title;
    while (ctx.measureText(fittedTitle).width > maxTitleWidth && fittedTitle.length > 4) {
      fittedTitle = fittedTitle.slice(0, -2) + "…";
    }
    ctx.fillText(fittedTitle, padding, padding + 95);

    let y = padding + titleHeight;
    layouts.forEach(layout => {
      const [accent, dark] = tierColours[layout.tier];
      ctx.fillStyle = "rgba(255,255,255,0.045)";
      ctx.fillRect(padding, y, width - padding * 2, layout.height);
      ctx.fillStyle = accent;
      ctx.fillRect(padding, y, labelWidth, layout.height);
      ctx.fillStyle = dark;
      ctx.font = "900 58px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(layout.tier, padding + labelWidth / 2, y + layout.height / 2);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";

      if (!layout.names.length) {
        ctx.fillStyle = "#8198b8";
        ctx.font = "italic 23px Arial, sans-serif";
        ctx.fillText("No drivers placed", contentStart, y + layout.height / 2 + 8);
      } else {
        layout.lines.forEach((line, lineIndex) => {
          let x = contentStart;
          const chipY = y + 16 + lineIndex * 50;
          line.forEach(chip => {
            const chipWidth = Math.min(chip.width, contentWidth);
            ctx.fillStyle = dark;
            ctx.fillRect(x, chipY, chipWidth, 36);
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x, chipY, chipWidth, 36);
            ctx.fillStyle = "#ffffff";
            ctx.font = "700 22px Arial, sans-serif";
            let displayName = chip.name;
            while (ctx.measureText(displayName).width > chipWidth - 24 && displayName.length > 4) {
              displayName = displayName.slice(0, -2) + "…";
            }
            ctx.fillText(displayName, x + 12, chipY + 24);
            x += chipWidth + 12;
          });
        });
      }
      y += layout.height + rowGap;
    });

    ctx.fillStyle = "#8da5c5";
    ctx.font = "600 17px Arial, sans-serif";
    ctx.fillText("Made with DannyMacF1", padding, height - 28);

    canvas.toBlob(blob => {
      if (!blob) {
        setStatus("Could not create the image. Please try again.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = (title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "dannymacf1-tier-list") + ".png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setStatus("Your tier list image has been exported.");
    }, "image/png");
  }

  exportButton.addEventListener("click", exportPng);
  titleInput.addEventListener("input", () => {
    if (titleInput.value.length >= 80) setStatus("Titles can be up to 80 characters.");
    else setStatus("");
  });
  renderBoard();
  refreshDriverOptions();
})();


// Dream 5-A-Side: select exactly five current championship drivers within £100m.
(function initDreamFive() {
  const modal = document.getElementById("dreamFiveModal");
  const openButton = document.getElementById("openDreamFive");
  const closeButton = document.getElementById("closeDreamFive");
  const driverSelect = document.getElementById("dreamFiveDriverSelect");
  const priceDisplay = document.getElementById("dreamFiveDriverPrice");
  const addButton = document.getElementById("addDreamFiveDriver");
  const squadElement = document.getElementById("dreamFiveSquad");
  const remainingElement = document.getElementById("dreamFiveRemaining");
  const countElement = document.getElementById("dreamFiveSquadCount");
  const fillElement = document.getElementById("dreamFiveBudgetFill");
  const messageElement = document.getElementById("dreamFiveSquadMessage");
  const statusElement = document.getElementById("dreamFiveStatus");
  const clearButton = document.getElementById("clearDreamFive");
  const exportButton = document.getElementById("exportDreamFive");
  const budget = 100;
  const basePrice = 5;
  const pricePerWin = 2;
  let drivers = [];
  let squad = [];

  if (!modal || !openButton || !driverSelect || !squadElement) return;

  const priceFor = driver => basePrice + Math.max(0, Number(driver.wins) || 0) * pricePerWin;
  const money = value => "£" + Number(value).toFixed(0) + "m";
  const spend = () => squad.reduce((sum, driver) => sum + driver.price, 0);
  const findDriver = name => drivers.find(driver => driver.name === name);

  function setStatus(message) {
    statusElement.textContent = message || "";
  }

  function refreshDrivers() {
    drivers = getDrivers()
      .map(driver => ({...driver, name: String(driver.name || "").trim()}))
      .filter(driver => driver.name)
      .map(driver => ({...driver, price: priceFor(driver)}))
      .sort((a, b) => Number(b.wins) - Number(a.wins) || a.name.localeCompare(b.name));
    renderOptions();
  }

  function renderOptions() {
    const selectedName = driverSelect.value;
    const selectedNames = new Set(squad.map(driver => driver.name.toLowerCase()));
    driverSelect.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select a driver…";
    driverSelect.appendChild(placeholder);
    drivers.forEach(driver => {
      const option = document.createElement("option");
      option.value = driver.name;
      option.textContent = driver.name + " · " + money(driver.price) + " · " + (Number(driver.wins) || 0) + " " + ((Number(driver.wins) || 0) === 1 ? "win" : "wins");
      option.disabled = selectedNames.has(driver.name.toLowerCase());
      driverSelect.appendChild(option);
    });
    if (selectedName && drivers.some(driver => driver.name === selectedName) && !selectedNames.has(selectedName.toLowerCase())) {
      driverSelect.value = selectedName;
    }
    updateSelectedPrice();
  }

  function updateSelectedPrice() {
    const driver = findDriver(driverSelect.value);
    priceDisplay.textContent = driver ? money(driver.price) : "—";
    const hasRoom = squad.length < 5;
    const fitsBudget = driver && spend() + driver.price <= budget;
    addButton.disabled = !driver || !hasRoom || !fitsBudget;
    if (driver && !fitsBudget) {
      setStatus("That driver would take your squad over the £100m budget.");
    } else if (driver && !hasRoom) {
      setStatus("Your five-driver squad is full. Remove someone to make a change.");
    } else if (driver) {
      setStatus("");
    }
  }

  function renderSquad() {
    squadElement.replaceChildren();
    if (!squad.length) {
      const empty = document.createElement("div");
      empty.className = "dream-five-empty";
      empty.textContent = "Your squad is empty. Choose a driver above to get started.";
      squadElement.appendChild(empty);
    }
    for (let i = 0; i < 5; i++) {
      const driver = squad[i];
      const slot = document.createElement("article");
      slot.className = "dream-five-slot" + (driver ? " is-filled" : "");
      const number = document.createElement("span");
      number.className = "dream-five-slot-number";
      number.textContent = String(i + 1).padStart(2, "0");
      slot.appendChild(number);
      if (driver) {
        const details = document.createElement("div");
        const name = document.createElement("div");
        name.className = "dream-five-slot-name";
        name.textContent = driver.name;
        const price = document.createElement("div");
        price.className = "dream-five-slot-price";
        price.textContent = money(driver.price);
        details.append(name, price);
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "dream-five-remove";
        remove.textContent = "REMOVE";
        remove.setAttribute("aria-label", "Remove " + driver.name + " from squad");
        remove.addEventListener("click", () => {
          squad = squad.filter(item => item.name !== driver.name);
          renderSquad();
          renderOptions();
          setStatus(driver.name + " removed from your squad.");
        });
        slot.append(details, remove);
      } else {
        const emptyName = document.createElement("div");
        emptyName.className = "dream-five-slot-name";
        emptyName.textContent = "Empty slot";
        slot.appendChild(emptyName);
      }
      squadElement.appendChild(slot);
    }

    const total = spend();
    remainingElement.textContent = money(budget - total);
    countElement.textContent = squad.length + " / 5";
    fillElement.style.width = Math.min(100, total / budget * 100) + "%";
    messageElement.textContent = squad.length === 5
      ? "Five drivers selected — dream team complete!"
      : (5 - squad.length) + " spot" + (5 - squad.length === 1 ? "" : "s") + " left";
    clearButton.disabled = squad.length === 0;
    updateSelectedPrice();
  }

  function openGame() {
    refreshDrivers();
    renderSquad();
    modal.hidden = false;
    document.body.classList.add("dream-five-open");
    setStatus("");
    driverSelect.focus();
  }

  function closeGame() {
    modal.hidden = true;
    document.body.classList.remove("dream-five-open");
    openButton.focus();
  }

  openButton.addEventListener("click", openGame);
  closeButton.addEventListener("click", closeGame);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeGame();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeGame();
  });
  driverSelect.addEventListener("change", updateSelectedPrice);

  addButton.addEventListener("click", () => {
    const driver = findDriver(driverSelect.value);
    if (!driver) return;
    if (squad.some(item => item.name.toLowerCase() === driver.name.toLowerCase())) {
      setStatus("That driver is already in your squad.");
      return;
    }
    if (squad.length >= 5) {
      setStatus("Your squad is full. Remove a driver before adding another.");
      return;
    }
    if (spend() + driver.price > budget) {
      setStatus("That driver would take your squad over the £100m budget.");
      return;
    }
    squad.push({...driver});
    renderSquad();
    renderOptions();
    driverSelect.value = "";
    updateSelectedPrice();
    setStatus(driver.name + " added for " + money(driver.price) + ".");
  });

  function exportSquadPng() {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 900;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setStatus("Your browser could not create the image. Please try another browser.");
        return;
      }

      const width = canvas.width, height = canvas.height;
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, "#07152f");
      bg.addColorStop(1, "#10294b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#a9cfff";
      ctx.fillRect(64, 64, 8, 42);
      ctx.font = "800 22px Arial, sans-serif";
      ctx.fillText("TTDM  /  FANTASY", 90, 92);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 58px Arial, sans-serif";
      ctx.fillText("TTDM FANTASY", 64, 178);
      ctx.fillStyle = "#a9cfff";
      ctx.font = "700 24px Arial, sans-serif";
      ctx.fillText("YOUR DREAM SQUAD", 64, 232);

      const total = spend();
      ctx.fillStyle = "rgba(255,255,255,0.07)";
      ctx.fillRect(64, 270, width - 128, 112);
      ctx.fillStyle = "#a9cfff";
      ctx.font = "700 17px Arial, sans-serif";
      ctx.fillText("TOTAL SPENT", 92, 309);
      ctx.fillText("BUDGET REMAINING", 390, 309);
      ctx.fillText("SQUAD", 750, 309);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 34px Arial, sans-serif";
      ctx.fillText(money(total), 92, 352);
      ctx.fillText(money(budget - total), 390, 352);
      ctx.fillText(squad.length + " / 5", 750, 352);

      squad.forEach((driver, index) => {
        const y = 414 + index * 78;
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fillRect(64, y, width - 128, 62);
        ctx.fillStyle = "#a9cfff";
        ctx.font = "800 20px Arial, sans-serif";
        ctx.fillText(String(index + 1).padStart(2, "0"), 88, y + 38);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 24px Arial, sans-serif";
        let name = driver.name;
        while (ctx.measureText(name).width > 690 && name.length > 4) name = name.slice(0, -2) + "…";
        ctx.fillText(name, 150, y + 38);
        ctx.fillStyle = "#a9cfff";
        ctx.textAlign = "right";
        ctx.font = "800 23px Arial, sans-serif";
        ctx.fillText(money(driver.price), width - 92, y + 38);
        ctx.textAlign = "left";
      });

      if (!squad.length) {
        ctx.fillStyle = "#a9cfff";
        ctx.font = "600 24px Arial, sans-serif";
        ctx.fillText("No drivers selected yet", 92, 465);
      }
      ctx.fillStyle = "#8da5c5";
      ctx.font = "600 17px Arial, sans-serif";
      ctx.fillText("£100m budget  ·  £5m base + £2m per championship win", 64, 846);
      ctx.fillText("Made with DannyMacF1", 64, 872);

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      const slug = squad.length
        ? squad.map(driver => driver.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")).join("-").slice(0, 70)
        : "empty-squad";
      link.href = dataUrl;
      link.download = "ttdm-fantasy-" + slug + ".png";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setStatus("Image export triggered. Check your Downloads folder.");
    } catch (error) {
      console.error("Dream 5-A-Side export failed:", error);
      setStatus("Export failed. Please try another browser or check download permissions.");
    }
  }

  if (exportButton) {
    exportButton.addEventListener("click", event => {
      event.preventDefault();
      exportSquadPng();
    });
  }

  clearButton.addEventListener("click", () => {
    squad = [];
    renderSquad();
    renderOptions();
    driverSelect.value = "";
    updateSelectedPrice();
    setStatus("Your squad has been reset.");
  });

  renderSquad();
  refreshDrivers();
})();


// Driver Daily: a date-seeded guessing game using the live championship driver list.
(function initDriverDaily() {
  const modal = document.getElementById("driverDailyModal");
  const openButton = document.getElementById("openDriverDaily");
  const closeButton = document.getElementById("closeDriverDaily");
  const input = document.getElementById("driverDailyInput");
  const submit = document.getElementById("driverDailySubmit");
  const grid = document.getElementById("driverDailyGrid");
  const status = document.getElementById("driverDailyStatus");
  const suggestions = document.getElementById("driverDailySuggestions");
  const result = document.getElementById("driverDailyResult");
  const attemptsLabel = document.getElementById("driverDailyAttempts");
  const dateLabel = document.getElementById("driverDailyDate");
  const streakLabel = document.getElementById("driverDailyStreak");
  if (!modal || !openButton || !closeButton || !input || !submit || !grid) return;

  const storageKey = "dannymacf1-driver-daily-v1";
  const todayKey = () => {
    const now = new Date();
    return now.getUTCFullYear() + "-" + String(now.getUTCMonth()+1).padStart(2,"0") + "-" + String(now.getUTCDate()).padStart(2,"0");
  };
  const countryNames = {
    barbados:"Barbados", britain:"England", england:"England", wales:"Wales",
    scotland:"Scotland", ireland:"Ireland", netherlands:"Netherlands"
  };
  const clean = value => String(value ?? "").trim();
  const normalise = value => clean(value).toLowerCase();
  const availableDrivers = () => getDrivers().map(driver => ({
    ...driver,
    name: clean(driver.name),
    country: clean(driver.country),
    platform: clean(driver.platform),
    wins: Math.max(0, Number(driver.wins) || 0)
  })).filter(driver => driver.name);
  const driverKey = driver => [normalise(driver.name), normalise(driver.country), driver.wins, normalise(driver.platform)].join("|");
  const hash = value => {
    let h = 2166136261;
    for (let i=0;i<value.length;i++) { h ^= value.charCodeAt(i); h = Math.imul(h,16777619); }
    return h >>> 0;
  };
  const puzzlePool = () => {
    const drivers = availableDrivers().sort((a,b)=>a.name.localeCompare(b.name));
    if (!drivers.length) return [];
    const seed = hash(todayKey() + "|dannymacf1-driver-daily-v1|" + drivers.map(driverKey).join(";"));
    return drivers;
  };
  const answerForToday = () => {
    const pool = puzzlePool();
    if (!pool.length) return null;
    return pool[hash(todayKey() + "|daily-answer|" + pool.map(driverKey).join(";")) % pool.length];
  };
  const clueValues = driver => ({
    nationality: countryNames[normalise(driver.country)] || driver.country || "Not listed",
    wins: String(driver.wins),
    platform: driver.platform || "Not listed"
  });
  const flagCode = country => ({
    barbados:"bb", britain:"gb-eng", england:"gb-eng", wales:"gb-wls",
    scotland:"gb-sct", ireland:"ie", netherlands:"nl"
  })[normalise(country)] || "";
  let guesses = [];
  let complete = false;
  let won = false;
  let currentAnswer = null;
  let gameDate = "";

  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      if (saved.date === gameDate && Array.isArray(saved.guesses)) {
        guesses = saved.guesses.filter(item => typeof item === "string").slice(0,5);
        complete = Boolean(saved.complete);
        won = Boolean(saved.won);
      } else {
        guesses = []; complete = false; won = false;
      }
    } catch { guesses = []; complete = false; won = false; }
  }
  function saveState() {
    try { localStorage.setItem(storageKey, JSON.stringify({date:gameDate,guesses,complete,won})); } catch {}
  }
  function setStatus(message) { status.textContent = message || ""; }
  function getGuessedDrivers() {
    const all = getDrivers();
    return guesses.map(name => all.find(driver => normalise(driver.name) === normalise(name))).filter(Boolean);
  }
  function renderGrid() {
    grid.replaceChildren();
    getGuessedDrivers().forEach((driver,index) => {
      const values = clueValues(driver);
      const answerValues = clueValues(currentAnswer);
      const row = document.createElement("div");
      row.className = "driver-daily-row";
      const cells = [
        {label:"Driver",value:driver.name,match:normalise(driver.name)===normalise(currentAnswer.name)},
        {label:"Nationality",value:values.nationality,match:normalise(values.nationality)===normalise(answerValues.nationality)},
        {label:"Championship wins",value:values.wins===answerValues.wins?values.wins:(values.wins+" · "+(Number(values.wins)<Number(answerValues.wins)?"Higher ↑":"Lower ↓")),match:values.wins===answerValues.wins,detail:values.wins+" wins"},
        {label:"Gaming platform",value:values.platform,match:normalise(values.platform)===normalise(answerValues.platform)}
      ];
      cells.forEach((cell,cellIndex) => {
        const tile=document.createElement("div");
        tile.className="driver-daily-cell "+(cell.match?"is-correct":"is-wrong");
        tile.style.setProperty("--tile-delay",(index*4+cellIndex)*65+"ms");
        tile.textContent=cell.value;
        tile.setAttribute("aria-label",cell.label+": "+(cell.detail||cell.value)+(cell.match?", correct":cell.label==="Championship wins"?", "+cell.value.toLowerCase()+" than the answer":", not a match"));
        row.appendChild(tile);
      });
      grid.appendChild(row);
    });
    attemptsLabel.textContent = complete ? (won ? "SOLVED" : "CHALLENGE COMPLETE") : (5-guesses.length)+" GUESSES LEFT";
  }
  function renderResult() {
    result.hidden = !complete;
    if (!complete) return;
    const summary = won
      ? "You found "+currentAnswer.name+" in "+guesses.length+" "+(guesses.length===1?"guess":"guesses")+"."
      : "Today's driver was "+currentAnswer.name+".";
    result.textContent = summary+" Come back tomorrow for a new challenge.";
  }
  function updateSuggestions() {
    const query=normalise(input.value);
    suggestions.replaceChildren();
    if (!query || complete) { suggestions.hidden=true; return; }
    const already=new Set(guesses.map(normalise));
    const matches=availableDrivers().filter(driver => !already.has(normalise(driver.name)) && normalise(driver.name).includes(query)).slice(0,6);
    if (!matches.length) { suggestions.hidden=true; return; }
    matches.forEach(driver => {
      const button=document.createElement("button");
      button.type="button";
      button.textContent=driver.name;
      button.addEventListener("click",()=>{input.value=driver.name;suggestions.hidden=true;input.focus();});
      suggestions.appendChild(button);
    });
    suggestions.hidden=false;
  }
  function submitGuess() {
    if (complete) return;
    const value=clean(input.value);
    if (!value) { setStatus("Enter a driver username to make a guess."); return; }
    const match=availableDrivers().find(driver=>normalise(driver.name)===normalise(value));
    if (!match) { setStatus("That driver is not in the current standings."); return; }
    if (guesses.some(name=>normalise(name)===normalise(match.name))) { setStatus("You have already guessed that driver."); return; }
    guesses.push(match.name);
    won=normalise(match.name)===normalise(currentAnswer.name);
    complete=won || guesses.length>=5;
    saveState();
    renderGrid();
    renderResult();
    input.value="";
    suggestions.hidden=true;
    input.disabled=complete;
    submit.disabled=complete;
    if (won) setStatus("Correct. You found today's driver.");
    else if (complete) setStatus("That's five guesses. The answer is revealed below.");
    else setStatus("Not quite. The green clues match today's driver; the other clues do not.");
    updateStreak();
  }
  function updateStreak() {
    try {
      const stats=JSON.parse(localStorage.getItem(storageKey+"-stats")||"{}");
      const previous=stats.lastPlayed===gameDate ? stats : {streak:stats.lastPlayed===yesterdayKey()?Number(stats.streak)||0:0};
      if (complete && stats.lastCompleted!==gameDate) {
        previous.streak=won?(Number(previous.streak)||0)+1:0;
        previous.lastCompleted=gameDate;
      }
      previous.lastPlayed=gameDate;
      localStorage.setItem(storageKey+"-stats",JSON.stringify(previous));
      streakLabel.textContent="CURRENT STREAK: "+(Number(previous.streak)||0);
    } catch { streakLabel.textContent=""; }
  }
  function yesterdayKey() {
    const date=new Date(gameDate+"T00:00:00Z");date.setUTCDate(date.getUTCDate()-1);
    return date.toISOString().slice(0,10);
  }
  function startGame() {
    gameDate=todayKey();
    currentAnswer=answerForToday();
    dateLabel.textContent=gameDate;
    if (!currentAnswer) {
      setStatus("There are not yet enough complete driver profiles to create today's puzzle.");
      input.disabled=true;submit.disabled=true;return;
    }
    readState();
    renderGrid();
    renderResult();
    input.disabled=complete;
    submit.disabled=complete;
    updateStreak();
    if (complete) setStatus(won?"You have already solved today's challenge.":"Today's challenge is complete.");
    else setStatus("Make a guess to reveal the clue matches.");
  }
  function openGame() {
    startGame();modal.hidden=false;document.body.classList.add("driver-daily-open");
    if (!input.disabled) input.focus();
  }
  function closeGame() { modal.hidden=true;document.body.classList.remove("driver-daily-open");openButton.focus(); }
  openButton.addEventListener("click",openGame);
  closeButton.addEventListener("click",closeGame);
  modal.addEventListener("click",event=>{if(event.target===modal)closeGame();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!modal.hidden)closeGame();});
  input.addEventListener("input",updateSuggestions);
  input.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();submitGuess();}if(event.key==="Escape")suggestions.hidden=true;});
  submit.addEventListener("click",submitGuess);

  // Keep the launch button available while the game state is not yet initialised.
})();
