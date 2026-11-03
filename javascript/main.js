//get total
//create product
//save localstorage
//clear input
//read
//count
//delete
//ubdate
//search
//validt data
let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let photoProduct = document.getElementById("photoProduct")
let submit = document.getElementById("submit")
let temp = total;
let modeSearch = "title";
let mode = "create";
let t;
// console.log(title, price, taxes, ads, discount, total, count, category, photoProduct, submit);
function getTotal() {
    if (price.value != "") {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.backgroundColor = "rgba(17, 165, 128, 0.48)";
    }
    else {
        total.style.backgroundColor = "rgba(238, 3, 27, 0.366)";
        total.innerHTML = "";

    }
};

//create new product
let dataPro;
if (localStorage.product != null) {
    dataPro = JSON.parse(localStorage.product);
}
else {
    dataPro = [];
}


submit.onclick = function () {
    let file = photoProduct.files[0];

    let newProduct = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
        photoProduct: "",
        
        stateCell: function () {
            if (this.title === "" || this.price === "" ||
                this.taxes === "" || this.ads === "" ||
                this.discount === "" || this.category === "" ||
                this.count === "") {
                alert("لديك حقول فارغة");
                return false;
            }
            return true;
        },
    };

    if (newProduct.stateCell()) {

        if (file) {
            let reader = new FileReader();

            reader.onload = function () {
                newProduct.photoProduct = reader.result;
                saveProduct();
            };

            reader.readAsDataURL(file);
        }
        else if (mode === "update") {
            newProduct.photoProduct = dataPro[t].photoProduct;
            saveProduct();
        }
        else {
            alert("اختر صورة المنتج");
        }
    }

    function saveProduct() {
        if (mode === "create") {
            for (let i = 0; i < newProduct.count; i++) {
                dataPro.push({...newProduct});
            }
        }
        else {
            dataPro[t] = newProduct;
            mode = "create";
            submit.innerHTML = "اضافة";
            count.style.display = "block";
        }

        localStorage.setItem("product", JSON.stringify(dataPro));

        clearInput();
        showProduct();
    }
};

//clear inputs after addtion product
function clearInput() {
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
    photoProduct.value = "";
}

//update product
function showProduct() {
    getTotal();
    tbody = ``;
    for (let i = 0; i < dataPro.length; i++) {
        tbody += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td><img style="width: 70px; border-radius: 10px;" src="${dataPro[i].photoProduct}" alt=""></td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateProduct(${i})">تعديل</button></td>
                <td><button onclick="deleteProduct(${i})">حذف</button></td>
            </tr>
            `

    }
    document.getElementById("table-products").innerHTML = tbody;
    let btnDeleteAll = document.getElementById("btnDeleteAll")
    if (dataPro.length > 0) {
        btnDeleteAll.innerHTML = `<button onclick="daletaAll()">  حذف الكل (${dataPro.length}) </button>`;
    }
    else {
        btnDeleteAll.innerHTML = ""
    }

}
function deleteProduct(index) {
    dataPro.splice(index, 1);
    localStorage.product = JSON.stringify(dataPro);
    showProduct();
}
function daletaAll() {
    localStorage.clear();
    dataPro.splice(0)
    showProduct();
}
//update product
function updateProduct(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    count.style.display = "none";
    category.value = dataPro[i].category;
    submit.innerHTML = "تعديل";
    t = i;
    mode = "update";
    scroll({
        top: 0,
        behavior: "smooth",
    });
}
function getSearchMode(id) {
    let search = document.getElementById("search");
    for (let i = 0; i < dataPro.length; i++) {
        if (id === "searchByTitle") {
            mode = "title";
            search.placeholder = "البحث بالاسم";
        }
        else {
            mode = "catogery";
            search.placeholder = "البحث بواسطة القسم";
        }
        search.focus();
        search.style.color = "black";
        search.clear();
        showProduct();

    }
}
function searchData(value) {
    let tb = ``;
    for (let i = 0; i < dataPro.length; i++) {
        if (mode === "title") {

            if (dataPro[i].title.includes(value.toLowerCase())) {
                tb += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td><img style="width: 70px; border-radius: 10px;" src="${dataPro[i].photoProduct}" alt=""></td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateProduct(${i})">تعديل</button></td>
                <td><button onclick="deleteProduct(${i})">حذف</button></td>
            </tr>
            `
            }
        }

        else {
            if (dataPro[i].category.includes(value.toLowerCase())) {
                tb += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td><img style="width: 70px; border-radius: 10px;" src="${dataPro[i].photoProduct}" alt=""></td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateProduct(${i})">تعديل</button></td>
                <td><button onclick="deleteProduct(${i})">حذف</button></td>
            </tr>
            `
            }

        }
    }
    document.getElementById("table-products").innerHTML = tb;
}

showProduct();