function display(value) {
    document.getElementById("result").value += value
}

function clear_input() {
    document.getElementById("result").value = ""
}

function eval_expr() {
    document.getElementById("result").value = eval(document.getElementById("result").value)
    
}

function backspace_expr() {
    expr = document.getElementById("result").value
    expr = expr.slice(0,-1) + ""
    document.getElementById("result").value = expr
    
}