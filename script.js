var all = document.querySelector(".all");
var btn = document.querySelector(".btn");
var loader = document.getElementById("loader");

var k = 0;


function showLoader() {
    loader.style.display = "block";
    all.style.opacity = "0.3";
}

// HIDE LOADER
function hideLoader() {
    loader.style.display = "none";
    all.style.opacity = "1";
}

function ok(k) {

   
    if (k === 0) {
        all.innerHTML = "";
    }

    showLoader();

    fetch("https://newsapi.org/v2/everything?q=tesla&sortBy=publishedAt&apiKey=501a4ffa70e54a7882f62ac4d63d3e70")
        .then((response) => response.json())
        .then((data) => {

           
            if (!data.articles || data.articles.length === 0) {
                hideLoader();
                return;
            }

            for (let i = k; i < k + 9; i++) {

               
                if (!data.articles[i]) break;

                var box = document.createElement("div");
                box.classList.add("box");
                all.appendChild(box);

                var img = document.createElement("img");
                img.classList.add("img");
                img.src = data.articles[i].urlToImage || "https://via.placeholder.com/300";
                box.appendChild(img);

                var data11 = document.createElement("div");
                data11.classList.add("data");
                box.appendChild(data11);

                var data1 = document.createElement("div");
                data1.classList.add("data1");
                data1.textContent = data.articles[i].title || "No title";
                data11.appendChild(data1);

                var data2 = document.createElement("div");
                data2.classList.add("data2");
                data2.textContent = data.articles[i].content || "";
                data11.appendChild(data2);
            }

            hideLoader();
        })
        .catch((error) => {
            console.log(error);
            loader.innerHTML = "<p style='color:red'>Failed to load news</p>";
        });
}


ok(k);


btn.addEventListener("click", () => {
    k = k + 9;
    ok(k);
});
