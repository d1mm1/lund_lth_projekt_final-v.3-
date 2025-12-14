// Frågor och svar
const frågor = [
    {
		fråga: "1. Vilken faktor bidrar mest till att fossila bränslen driver klimatförändringar? ",
        alternativ: ["A. De producerar mer värme än förnybara energikällor", 
		"B. De orsakar utsläpp av växthusgaser som lagrats i miljontals år", 
		"C. De används främst i länder med höga temperaturer",
		"D. De kräver mer markyta än sol- och vindkraft"],
        rättSvar: 1,
		ämne: "Klimat & Energi"
    },
    {
		fråga: "2. Vilken av följande förändringar skulle mest påverka ett lands möjligheter att nå klimatmålen? ",
        alternativ: ["A. Ökad import av konsumtionsvaror", 
		"B. Sänkta elpriser för privatpersoner", 
		"C. Snabbare övergång från kolkraft till förnybar energi",
		"D. Ökad användning av kärnkraftverk under vinterhalvåret"],
        rättSvar: 2,
		ämne: "Klimat & Energi"
    },
	{
		fråga: "3. Vad innebär energiomställning ur ett samhällsperspektiv? ",
        alternativ: ["A. Att hushåll och företag minskar sin elanvändning med 50 %", 
		"B. Att investeringar, infrastruktur och beteenden anpassas till hållbara energikällor", 
		"C. Att elnätet byggs om för att kunna leverera ström dygnet runt",
		"D. Att all fossil energi fasas ut inom ett enskilt år"],
        rättSvar: 1,
		ämne: "Klimat & Energi"
    },
	{
		fråga: "4. Vilken aspekt är central i konceptet hållbar konsumtion? ",
        alternativ: ["A. Att prioritera produkter med högst ekonomiskt värde", 
		"B. Att alltid välja lokalt producerade varor", 
		"C. Att köpa så få produkter som möjligt oavsett behov",
		"D. Att förstå produktens hela livscykel och dess totala påverkan"],
        rättSvar: 3,
		ämne: "Hållbar konsumtion"
    },
	{
		fråga: "5. Vad kännetecknar cirkulär ekonomi jämfört med linjär ekonomi? ",
        alternativ: ["A. Att produkter designas för lång livslängd och material cirkulation", 
		"B. Att företag fokuserar på snabb produktion och konsumtion", 
		"C. Att resurser används en gång och sedan ersätts",
		"D. Att allt avfall automatiskt bryts ned biologiskt"],
        rättSvar: 0,
		ämne: "Hållbar konsumtion"
    },
	{
		fråga: "6. Vilket påstående beskriver bäst hur individuella konsumtionsval påverkar globala utsläpp?",
        alternativ: ["A. De har liten betydelse eftersom utsläppen främst kommer från industrin", 
		"B. De kan vara betydande eftersom konsumtionsbaserade utsläpp ofta sker i andra länder", 
		"C. De påverkar bara den nationella statistiken, inte det globala klimatet",
		"D. De påverkar endast utsläppen inom transportsektorn"],
        rättSvar: 1,
		ämne: "Hållbar konsumtion"
    },
	{
		fråga: "7. Varför är jämlikhet en grundläggande del av social hållbarhet? ",
        alternativ: ["A. Eftersom jämlika samhällen använder färre naturresurser", 
		"B. Eftersom jämlikhet garanterar att alla har samma livsstil", 
		"C. Eftersom ojämlikhet riskerar att skapa instabilitet och begränsa människors möjligheter", 
		"D.  Eftersom jämlikhet automatiskt leder till ekonomisk tillväxt"],
        rättSvar: 2,
		ämne: "Social hållbarhet"
    },
	{
		fråga: "8. På vilket sätt bidrar delaktighet till ett mer socialt hållbart samhälle? ",
        alternativ: ["A. Genom att göra det enklare att genomföra stora miljöprojekt", 
		"B. Genom att säkerställa att beslutsprocesser bygger på både kunskap och olika erfarenheter", 
		"C. Genom att minska behovet av politiska representanter",
		"D. Genom att skapa enhetliga åsikter bland medborgarna"],
        rättSvar: 1,
		ämne: "Social hållbarhet"
    },
	{
		fråga: "9. Varför spelar genetisk mångfald en viktig roll inom biologisk mångfald? ",
        alternativ: ["A. Den gör att arter kan anpassa sig bättre till förändringar i miljön", 
		"B. Den garanterar att alla individer inom arten är lika", 
		"C. Den påverkar endast utseendet hos olika organismer",
		"D. Den är viktig enbart för växter, inte djur"],
        rättSvar: 0,
		ämne: "Biologisk mångfald"
    },
	{
		fråga: "10. Vilket av följande är ett komplext hot eftersom det förstärker flera andra hot mot biologisk mångfald?",
        alternativ: ["A. Ekoturism i skyddade områden", 
		"B. Invasiva arter som sprids till nya miljöer", 
		"C. Minskad användning av konstgödsel",
		"D. Restaurering av våtmarker"],
        rättSvar: 1,
		ämne: "Biologisk mångfald"
    }
];

// Visa quiz på sidan
function visaQuiz() {
    const quiz_innehåll = document.getElementById("quiz");
    let output = "";
	for (let index = 0; index < frågor.length; index++) {
		const q = frågor[index];

		let alternativHtml = "";
		for (let i = 0; i < q.alternativ.length; i++){
			const alt = q.alternativ[i];

			alternativHtml += `
				<label>
					<input type="radio" name="fråga${index}" value="${i}">  
					${alt}
				</label><br>
			`;
			//type="radio", frågor med 1 rätt svar
		};

        output += `
            <div class="fråga-block">
                <p><strong>${q.fråga}</strong></p>
                ${alternativHtml}
            </div>
        `;
    };

    quiz_innehåll.innerHTML = output;
}
function uppdateraFramsteg(rätt, fel) {
    let data = JSON.parse(localStorage.getItem("quiz_progress")) || {
        totalQuiz: 0,
        totalRight: 0,
        totalWrong: 0,
        lastRight: 0,
        lastWrong: 0
    };

    data.totalQuiz++;
    data.totalRight += rätt;
    data.totalWrong += fel;

    data.lastRight = rätt;
    data.lastWrong = fel;

    localStorage.setItem("quiz_progress", JSON.stringify(data));
    visaFramsteg();
}


// Visa enbart total quiz
function visaFramsteg() {
    const progressText = document.getElementById("progressText");
    let data = JSON.parse(localStorage.getItem("quiz_progress"));

    if (!data || data.totalQuiz === 0) {
        progressText.innerHTML = "Ingen data ännu – börja quizza! ✨";
        return;
    }

    progressText.innerHTML = `
        📅 Senaste quiz-resultat:<br>
        ✔️ Rätt: <strong>${data.lastRight}</strong><br>
        ❌ Fel: <strong>${data.lastWrong}</strong><br><br>

        🎯 Totalt antal quiz gjorda: <strong>${data.totalQuiz}</strong>
    `;
}



function kontrolleraQuiz() {
	let poäng = 0;
	let fel_lista = [];   // sparar alla fel
	let läs_mer_på_lista=[];  //en lista för att spara vilka ämnen det handlar om där man hade fel på

	for (let index = 0; index < frågor.length; index++) {
		const q = frågor[index];

		// hämta användarens svar
		const svar = document.querySelector(`input[name="fråga${index}"]:checked`);

		// om inget svar alls är valt – räkna som fel
		if (!svar) {
			fel_lista.push({
				fråga: q.fråga,
				användarSvar: "(inget svar)",
				rättSvar: q.alternativ[q.rättSvar]
			});
			continue;
		}

		const svarIndex = Number(svar.value);

		// rätt?
		if (svarIndex === q.rättSvar) {
			poäng++;
		} else {
			// lägg till i fel-listan
			fel_lista.push({
				fråga: q.fråga,
				användarSvar: q.alternativ[svarIndex],
				rättSvar: q.alternativ[q.rättSvar]
			});
			// ta reda på vilket ämne frågan handlar om och sparar i en lista
			if (q.ämne==="Klimat & Energi" && !läs_mer_på_lista.includes(q.ämne)){
				läs_mer_på_lista.push(q.ämne)
			}else if (q.ämne==="Hållbar konsumtion" && !läs_mer_på_lista.includes(q.ämne)){
				läs_mer_på_lista.push("Hållbar konsumtion")
			}else if (q.ämne==="Social hållbarhet" && !läs_mer_på_lista.includes(q.ämne)){
				läs_mer_på_lista.push("Social hållbarhet")
			}else if (q.ämne==="Biologisk mångfald" && !läs_mer_på_lista.includes(q.ämne)){
				läs_mer_på_lista.push("Biologisk mångfald")
			};
		}
	}

	// skriv ut resultat
	let resultatText = `Du fick ${poäng} av ${frågor.length} poäng!<br><br>`;

	if (fel_lista.length > 0) {
		resultatText += "Du hade fel på:<br><br>";
		for (let i = 0; i < fel_lista.length; i++) {
			const f = fel_lista[i];
			resultatText += 
				`• ${f.fråga}<br>   Ditt svar: ${f.användarSvar}<br>   Rätt svar: ${f.rättSvar}<br><br>`;
		}
		resultatText += "Vi rekommenderar att du läser mer om:<br><br>";
		for (let i = 0; i < läs_mer_på_lista.length; i++) {
			resultatText += `• ${läs_mer_på_lista[i]}<br>`
		}

	} else {
		resultatText += "Alla svar var rätt – bra jobbat!";
	}

	document.getElementById("result").innerHTML = resultatText;
	
    uppdateraFramsteg(poäng, frågor.length - poäng);


}


document.getElementById("submit").addEventListener("click", kontrolleraQuiz);


visaQuiz();
visaFramsteg();
