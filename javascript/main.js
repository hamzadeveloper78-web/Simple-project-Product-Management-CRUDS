
// ================================
// 1. Get Elements
// ================================

let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let photoProduct = document.getElementById("photoProduct");
let submit = document.getElementById("submit");
let search = document.getElementById("search");

let modeSearch = "title";
let mode = "create";
let t;


// ================================
// 2. Load Data From LocalStorage
// ================================

let dataPro;

if (localStorage.getItem("product") != null) {
    dataPro = JSON.parse(localStorage.getItem("product"));
}
else {
    dataPro = [];
}

// ================================
// 3. Get Total
// ================================
function getTotal() {

    if (price.value != "") {
        let result =
            (+price.value + +taxes.value + +ads.value)
            - +discount.value;
        total.innerHTML = resultك
      total.style.backgroundColor =
            "rgba(17, 165, 128, 0.48)";
    }
    else {
        total.innerHTML = "";
        total.style.backgroundColor ="rgba(238, 3, 27, 0.366)";
    }
}

// ================================
// 4. Validate Data
// ================================
function validData(newProduct) {
    if (
        newProduct.title === "" ||
        newProduct.price === "" ||
        newProduct.taxes === "" ||
        newProduct.ads === "" ||
        newProduct.discount === "" ||
        newProduct.category === ""
    ) {
     alert("لديك حقول فارغة");
        return false;
    }
    if (mode === "create" &&
        (count.value === "" || +count.value < 1 ||
            !Number.isInteger(+count.value))) {
        alert("أدخل عدد منتجات صحيح");
        return false;
    }
    return true;
}
// 5. Create Product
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
        photoProduct: ""
    };
    if (!validData(newProduct)) {
        return;
    }
    // If user selects a new image
    if (file) {
        let reader = new FileReader();
        reader.onload = function () {
            newProduct.photoProduct = reader.result;
            saveProduct();
        };
        reader.readAsDataURL(file);
    }
    // If update without selecting a new image
    else if (mode === "update") {
        newProduct.photoProduct =dataPro[t].photoProduct;
        saveProduct();
    }
    // Image is required when creating
    else {
        alert("اختر صورة المنتج");
    }
    // 6. Save Product
    function saveProduct() {
        if (mode === "create") {
            for (let i = 0; i < +newProduct.count; i++) {
                dataPro.push({ ...newProduct });
            }
        }
        else {
            dataPro[t] = newProduct;
            mode = "create";
            submit.innerHTML = "اضافة";
            count.style.display = "block";
        }
        localStorage.setItem("product",JSON.stringify(dataPro));
        showProduct();
        clearInput();
    }
};
// 7. Clear Inputs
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
    total.style.backgroundColor =
        "rgba(238, 3, 27, 0.366)";
}
// 8. Show Products
function showProduct() {
    let tbody = "";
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
                <td>
                    <img
                        style="width:70px; border-radius:10px;"
                        src="${dataPro[i].photoProduct}"
                        alt=""
                    >
                </td>
                <td>${dataPro[i].category}</td>
                <td>
                    <button onclick="updateProduct(${i})">
                        تعديل
                    </button>
                </td>
                <td>
                    <button onclick="deleteProduct(${i})">
                        حذف
                    </button>
                </td>
            </tr>
        `;
    }
    document.getElementById("table-products").innerHTML = tbody;
    // Delete All Button
    let btnDeleteAll =
        document.getElementById("btnDeleteAll");
    if (dataPro.length > 0) {
        btnDeleteAll.innerHTML = `
            <button onclick="daletaAll()">
                حذف الكل (${dataPro.length})
            </button>
        `;
    }
    else {
        btnDeleteAll.innerHTML = "";
    }
}
// ================================
// 9. Delete One Product
// ================================
function deleteProduct(index) {
    dataPro.splice(index, 1);
    localStorage.setItem(
        "product",
        JSON.stringify(dataPro)
    );
    showProduct();
}
// ================================
// 10. Delete All Products
// ================================
function daletaAll() {
    dataPro.splice(0);
    localStorage.setItem(
        "product",
        JSON.stringify(dataPro)
    );
    mode = "create";
    submit.innerHTML = "اضافة";
    count.style.display = "block";
    clearInput();
    showProduct();
}
// ================================
// 11. Update Product
// ================================
function updateProduct(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    count.style.display = "none";
    category.value = dataPro[i].category;
    // Image cannot be assigned to file input
    submit.innerHTML = "تعديل";
    t = i;
    mode = "update";
    scroll({
        top: 0,
        behavior: "smooth"
    });
}
// ================================
// 12. Search Mode
// ================================
function getSearchMode(id) {
    if (id === "searchByTitle") {
        modeSearch = "title";
        search.placeholder = "البحث بالاسم";
    }
    else {
        modeSearch = "category";
        search.placeholder = "البحث بواسطة القسم";
    }
    search.value = "";
    search.focus();
    showProduct();
}
//================================
// 13. Search Data
// ================================
function searchData(value) {
    let tb = "";
    for (let i = 0; i < dataPro.length; i++) {
        if (modeSearch === "title") {
            if (dataPro[i].title.includes(value.toLowerCase())) {
                tb += getProductRow(i);
            }
        }
        else {
            if (dataPro[i].category.includes(value.toLowerCase())) {
                tb += getProductRow(i);
            }
        }
    }
    document.getElementById("table-products").innerHTML = tb;
}
// ================================
// 14. Product Row
// ================================
function getProductRow(i) {
    return `
        <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>
                <img
                    style="width:70px; border-radius:10px;"
                    src="${dataPro[i].photoProduct}"
                    alt=""
                >
            </td>
            <td>${dataPro[i].category}</td>
            <td>
                <button onclick="updateProduct(${i})">
                    تعديل
                </button>
            </td>
            <td>
                <button onclick="deleteProduct(${i})">
                    حذف
                </button>
            </td>
        </tr>
    `;

}
// ================================
// 15. Initial Display
// ================================
showProduct();