let data = []
let myTodo = $("#myTodo")
let validasiInput = $("#validasi_input")
let checkbox = $("#flexCheckDefault")
let todo = $("#to_do")
let done = $("#done")

$("#submit").on("click", function () {
    if (myTodo.val() == "") {
        validasiInput.html("field tidak boleh kosong")
        return
    }

    data.push({
        task_list: myTodo.val(),
        status: checkbox.is(":checked")
    })

    renderList()
    myTodo.val("")
    checkbox.prop("checked", false)
    validasiInput.html("")
})

function renderList() {
    let dataTodo = data.filter(d => d?.status === false) ?? []
    let dataDone = data.filter(d => d.status === true) ?? []

    todo.html($.map(dataTodo, function (d, i) {
        return `<li>${d.task_list} 
            <a href="#" class="text-danger ms-2" onclick="deleteList(${i}, false)">HAPUS</a>
        </li>`
    }).join(""))

    done.html($.map(dataDone, function (d, i) {
        return `<li>${d.task_list} 
            <a href="#" class="text-danger ms-2" onclick="deleteList(${i}, true)">HAPUS</a>
        </li>`
    }).join(""))
}

function deleteList(i, status) {
    let filtered = data.filter(d => d.status === status)
    let target = filtered[i]

    data = $.grep(data, function (d) {
        return d.task_list !== target.task_list || d.status !== target.status
    })

    renderList()
}