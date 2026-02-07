// 1. መረጃውን እዚሁ ፋይል ውስጥ እናስቀምጠው (CORS እንዳያስቆመን)
const localData = {
  "ታቦት": {
    "ጽሑፍ": "ታቦት በኢትዮጵያ ኦርቶዶክስ ተዋህዶ ቤተክርስቲያን ቀኖና፣ ጽላቱ (ዐሥርቱ ትእዛዛት የተጻፉበት የድንጋይ ሰሌዳ) የሚቀመጥበት፣ ከእንጨት የተሠራ ማደሪያ ወይም ታቦተ ሕግ (Ark of the Covenant) ማለት ነው።\n\nበአማርኛ 'ቤተ' (ቤት) እና 'አደረ' (ማደሪያ) ከሚሉ የግዕዝ ቃላት የወጣ ሲሆን፣ የእግዚአብሔር ማደሪያና መገለጫ ተደርጎ ይወሰዳል።\n\nዋና ዋና ነጥቦች፦\n• ትርጉም: ታቦት ማለት ማደሪያ፣ ሣጥን፣ ወይም የጽላት መቀመጫ ማለት ነው።\n• ጽላት (Tablet): ታቦቱ ውስጥ የሚቀመጠው የተቀደሰ ድንጋይ ነው።\n• አጠቃቀም: በዓቢይ በዓላት (እንደ ጥምቀት) በካህናት ተሸክሞ ይወጣል።\n• የእንግሊዘኛ ትርጉም: Ark, Ark of the Covenant, Tabot።\n\nታቦት ለጽላተ ኪዳኑ ማደሪያ በመሆኑ እንደ እግዚአብሔር አምላክነት መገለጫ ተደርጎ በቤተክርስቲያን ስርዓት ከፍተኛ ክብር ይሰጠዋል።",
    "ቪዲዮ": "https://www.youtube.com/embed/dQw4w9WgXcQ",
    "መጽሐፍት": "ታቦት.pdf",
    "ሊንክ": "https://eotc.tv"
},
 "ሰንበት": {
    "ጽሑፍ": "ሰንበት ማለት 'ዕረፍት' ማለት ነው። በቤተክርስቲያናችን አስተምህሮ ሁለት ሰንበታት (ቅዳሜና እሑድ) ይከበራሉ።\n\n• ቀዳሚት ሰንበት (ቅዳሜ)፦ እግዚአብሔር ፍጥረታትን ፈጥሮ ያረፈባት ዕለት ናት።\n• ሰንበተ ክርስቲያን (እሑድ)፦ ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ከሙታን ተለይቶ የተነሳባት ታላቅ ዕለት ናት።\n\nበእነዚህ ዕለታት ምዕመናን ከዓለማዊ ስራ ተለይተው ወደ ቤተክርስቲያን በመሄድ እንዲጸልዩና እንዲማሩ ይታዘዛል።",
    "ቪዲዮ": "https://www.youtube.com/embed/example_senbet",
    "መጽሐፍት": "መጽሐፈ ሰንበት",
    "ሊንክ": "https://eotc.tv"
  },
  "ምጽዋት": {
    "ጽሑፍ": "ምጽዋት ማለት ለአካለ ስንኩላን፣ ለድሆችና ለተቸገሩ ወገኖች በፈቃደኝነት የሚደረግ እርዳታ ወይም ስጦታ ነው።\n\nዋና ዋና ነጥቦች፦\n• ትርጉም፦ ምጽዋት ከፍቅር የሚመነጭ የቸርነት ስራ ነው።\n• ጥቅም፦ ምጽዋት ኃጢአትን ታስተሰርያለች፣ በረከትንም ታመጣለች።\n• አሰጣጥ፦ ስንመጸውት በትሕትና እና ያለ ትዕቢት መሆን አለበት።\n\n'የሚሰጥ ከሚቀበል ይልቅ ብፁዕ ነው' (የሐዋ. 20:35)።",
    "ቪዲዮ": "https://www.youtube.com/embed/example_mitswat",
    "መጽሐፍት": "ሃይማኖተ አበው",
    "ሊንк": "https://eotc.tv"
  },
  "ቅዳሴ": {
    "ጽሑፍ": "ቅዳሴ ማለት 'ማመስገን' ወይም 'መለየት' ማለት ነው። ካህኑና ህዝቡ በአንድነት ለእግዚአብሔር ምስጋና የሚያቀርቡበት ታላቅ የጸሎት አገልግሎት ነው።\n\n• ዓላማ፦ የጌታችንን ሞትና ትንሳኤ ለማሰብ እና ቅዱስ ቁርባንን ለመቀበል ነው።\n• 14ቱ ቅዳሴያት፦ ቤተክርስቲያናችን በተለያዩ ወቅቶች የሚቀደሱ 14 አይነት የቅዳሴ መጻሕፍት አሏት።\n\nበቅዳሴ ጊዜ ስጋ ወደሙ ይፈተታል፣ ሰማያዊ በረከትም ለምዕመናን ይሰጣል።",
    "ቪዲዮ": "https://www.youtube.com/embed/example_kidase",
    "መጽሐፍት": "መጽሐፈ ቅዳሴ",
    "ሊንክ": "https://eotc.tv"
  },
  "ጥምቀት": {
    "ጽሑፍ": "የጥምቀት መረጃ እዚህ ይገባል...",
    "ቪዲዮ": "ሊንክ...",
    "መጽሐፍት": "መጽሐፍ...",
    "ሊንክ": "ሊንክ..."
},
"ምልጃ": {
    "ጽሑፍ": "የጥምቀት መረጃ እዚህ ይገባል...",
    "ቪዲዮ": "ሊንክ...",
    "መጽሐፍት": "መጽሐፍ...",
    "ሊንክ": "ሊንክ..."
},
 "ስግደት": {
    "ጽሑፍ": "ሥርዓተ ስግደት\n\n" +
            "ስግደት ማለት 'ማጎንበስ፣ መንበርከክ፣ በግንባር መውደቅ...' ማለት ነው።\n\n" +
            "የአምልኮት ስግደት፦\n" +
            "ለአምላካችን እግዚአብሔር የሚሰገድ ስግደት የአምልኮት ስግደት ነው። በሉቃስ ወንጌል 'ለጌታ ለአምላክህ ስገድ' ተብሎ እንደተጻፈው እናቀርባለን።\n\n" +
            "የአምልኮተ ስግደት ሥርዓት፦\n" +
            "ለልዑል እግዚአብሔር የሚሰገድ ስግደት በንጹሑ ስፍራና በቅድስት ቤተ ክርስቲያን ከቅዱስ ሥዕሉ ፊት የሚደረግ ነው...",
    "ቪዲዮ": "...",
    "መጽሐፍት": "...",
    "ሊንክ": "..."
  },
  "ምስጢራተ ቤተክርስቲያን": {
        "ጽሑፍ": "ቤተክርስቲያን የምትፈጽማቸው ሰባቱ ምስጢራት፡-\n\n1. ምስጢረ ጥምቀት\n2. ምስጢረ ሜሮን\n3. ምስጢረ ቁርባን\n4. ምስጢረ ንስሐ\n5. ምስጢረ ክህነት\n6. ምስጢረ ተክሊል\n7. ምስጢረ ቀንዲል",
        "ቪዲዮ": "https://www.youtube.com/embed/example1",
        "መጽሐፍት": "mistirate_betekristian.pdf",
        "ሊንክ": "https://eotc.tv"
    },
  "ጾም": {
    "ጽሑፍ": "ጾም ማለት ለተወሰነ ጊዜ ከምግብና ከውኃ መከልከል፣ እንዲሁም ከክፉ ነገር ሁሉ መራቅ ማለት ነው።\n\nዋና ዋና የጾም ወቅቶች፦\n• ዓቢይ ጾም (የሁዳዴ ጾም)\n• የፍልሰታ ጾም\n• የገና ጾም (ጾመ ነቢያት)\n• የረቡዕና የአርብ ጾሞች\n\nጾም ከጸሎት ጋር ሲሆን የነፍስ መድኃኒት ይሆናል፤ ስጋዊ ፍላጎትንም ያሸንፋል።",
    "ቪዲዮ": "https://www.youtube.com/embed/example_tsom",
    "መጽሐፍት": "ፍትሐ ነገሥት",
    "ሊንክ": "https://eotc.tv"
  }
};

// 2. መረጃዎችን በዝርዝር የሚያሳይ ተግባር (PDF የሚከፍት ቁልፍን ጨምሮ)
async function showDetail(category, type) {
    let content = "ይቅርታ፣ ለዚህ ክፍል መረጃ ገና አልተዘጋጀም።";
    if (localData[category] && localData[category][type]) {
        content = localData[category][type];
    }

    // የቆየ ሳጥን ካለ ማጥፋት
    const oldDetail = document.getElementById('detailModal');
    if (oldDetail) oldDetail.remove();

    // አዲሱን ሳጥን መፍጠር
    const detailModal = document.createElement("div");
    detailModal.id = "detailModal";
    detailModal.className = "modal";
    detailModal.style.zIndex = "3000";

    let innerHtml = '<div class="modal-content" style="max-width: 550px; padding: 25px; border-radius: 20px; position:relative; background:white; margin:10% auto; text-align:center;">';
    innerHtml += '<span class="close" onclick="closeDetail()" style="position:absolute; right:20px; top:15px; cursor:pointer; font-size:28px; color:#888;">&times;</span>';
    innerHtml += '<h2 style="color: #5d4037; border-bottom: 2px solid #f4f4f4; padding-bottom: 10px;">' + category + ' - ' + type + '</h2>';
    innerHtml += '<div class="content-body" style="margin-top: 20px; text-align: left; max-height: 400px; overflow-y: auto;">';

    // የይዘት አይነት መለየት (PDF, Video, or Text)
    if (typeof content === 'string' && content.toLowerCase().endsWith(".pdf")) {
        innerHtml += '<div style="text-align:center; padding: 20px;">';
        innerHtml += '<p style="font-size: 19px; margin-bottom:20px;">📄 ይህ መጽሐፍ በ PDF ተዘጋጅቷል። ለማንበብ ከታች ያለውን ቁልፍ ይጫኑ።</p>';
        innerHtml += '<a href="' + content + '" target="_blank" style="display:inline-block; padding:12px 30px; background:#5d4037; color:white; border-radius:12px; text-decoration:none; font-weight:bold; font-size:18px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">መጽሐፉን ክፈት (PDF)</a>';
        innerHtml += '</div>';
    } else if (type === 'ቪዲዮ') {
        innerHtml += '<iframe width="100%" height="315" src="' + content + '" frameborder="0" allowfullscreen style="border-radius:15px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);"></iframe>';
    } else {
        innerHtml += '<p style="font-size: 19px; line-height: 1.8; color: #333; white-space: pre-line; padding:10px;">' + content + '</p>';
    }

innerHtml += '</div></div>';
    detailModal.innerHTML = innerHtml;
    document.body.appendChild(detailModal);
}

// 3. የምድብ ምርጫዎችን የሚያሳየው የመጀመሪያው ሳጥን
function openCategory(categoryName) {
    const oldModal = document.getElementById('categoryModal');
    if (oldModal) oldModal.remove();

    const categoryModal = document.createElement("div");
    categoryModal.id = "categoryModal";
    categoryModal.className = "modal";

    let catHtml = '<div class="modal-content" style="border-radius: 25px; padding: 30px; background:white; max-width:450px; margin:15% auto; position:relative;">';
    catHtml += '<span class="close" onclick="closeModal()" style="position:absolute; right:20px; top:15px; cursor:pointer; font-size:28px; color:#888;">&times;</span>';
    catHtml += '<h2 style="color: #5d4037; margin-bottom: 10px;">' + categoryName + '</h2>';
    catHtml += '<p style="color: #666; font-size:16px;">ምን ማየት ይፈልጋሉ?</p>';
    catHtml += '<hr style="opacity: 0.1; margin: 20px 0;">';
    catHtml += '<div class="options-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">';
    catHtml += '<button class="opt-btn" onclick="showDetail(\'' + categoryName + '\', \'ጽሑፍ\')" style="padding:15px; border-radius:12px; cursor:pointer; border:1px solid #eee; background:#fdfdfd;">📄 ጽሑፍ</button>';
    catHtml += '<button class="opt-btn" onclick="showDetail(\'' + categoryName + '\', \'ቪዲዮ\')" style="padding:15px; border-radius:12px; cursor:pointer; border:1px solid #eee; background:#fdfdfd;">🎥 ቪዲዮ</button>';
    catHtml += '<button class="opt-btn" onclick="showDetail(\'' + categoryName + '\', \'መጽሐፍት\')" style="padding:15px; border-radius:12px; cursor:pointer; border:1px solid #eee; background:#fdfdfd;">📚 መጽሐፍት</button>';
    catHtml += '<button class="opt-btn" onclick="showDetail(\'' + categoryName + '\', \'ሊንክ\')" style="padding:15px; border-radius:12px; cursor:pointer; border:1px solid #eee; background:#fdfdfd;">🔗 ሊንክ</button>';
    catHtml += '</div></div>';

    categoryModal.innerHTML = catHtml;
    document.body.appendChild(categoryModal);
}

// 4. ሳጥኖቹን መዝጊያ ትዕዛዞች
function closeModal() {
    const modal = document.getElementById('categoryModal');
    if (modal) modal.remove();
}

function closeDetail() {
    const detailModal = document.getElementById('detailModal');
    if (detailModal) detailModal.remove();
}

// 5. የመፈለጊያ ሳጥኑ (Search Bar) ተግባር
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const term = e.target.value.toLowerCase();
        const items = document.querySelectorAll('.category-item');

        items.forEach(item => {
            const title = item.innerText.toLowerCase();
            item.style.display = title.includes(term) ? "flex" : "none";
        });
    });
}