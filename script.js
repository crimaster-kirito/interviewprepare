// 标签页切换
function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.querySelector(`[data-tab="${tabId}"]`)?.classList.add('active');
    document.getElementById(tabId)?.classList.add('active');
    
    if (tabId === 'array') initArray();
    if (tabId === 'linkedlist') initLinkedList();
    if (tabId === 'stack') initStack();
    if (tabId === 'queue') initQueue();
    if (tabId === 'tree') initTree();
    if (tabId === 'graph') initGraph();
    if (tabId === 'hash') initHash();
    if (tabId === 'heap') initHeap();
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// ==================== 数组 ====================
let arrayData = [10, 20, 30, 40, 50];

function initArray() { renderArray(); showArrayQuiz(); }

function renderArray() {
    const container = document.getElementById('array-visual');
    container.innerHTML = '';
    arrayData.forEach((val, idx) => {
        const cell = document.createElement('div');
        cell.className = 'array-cell';
        cell.innerHTML = `${val}<span class="index">${idx}</span>`;
        container.appendChild(cell);
    });
}

function arrayAccess() {
    const index = parseInt(document.getElementById('array-index').value);
    const status = document.getElementById('array-status');
    if (isNaN(index) || index < 0 || index >= arrayData.length) {
        status.innerHTML = `❌ 索引 ${index} 超出范围！有效范围：0 ~ ${arrayData.length - 1}`;
        return;
    }
    const cells = document.querySelectorAll('.array-cell');
    cells.forEach(c => c.classList.remove('highlight'));
    cells[index].classList.add('highlight');
    status.innerHTML = `✅ 访问成功！arr[${index}] = <strong>${arrayData[index]}</strong> (时间复杂度：O(1))`;
}

function arrayInsert() {
    const index = parseInt(document.getElementById('array-index').value);
    const value = document.getElementById('array-value').value;
    const status = document.getElementById('array-status');
    if (isNaN(index) || index < 0 || index > arrayData.length) {
        status.innerHTML = `❌ 索引 ${index} 超出范围！`;
        return;
    }
    if (!value) { status.innerHTML = '❌ 请输入要插入的值'; return; }
    arrayData.splice(index, 0, value);
    renderArray();
    status.innerHTML = `✅ 插入成功！在索引 ${index} 处插入 "${value}" (时间复杂度：O(n))`;
}

function arrayDelete() {
    const index = parseInt(document.getElementById('array-index').value);
    const status = document.getElementById('array-status');
    if (isNaN(index) || index < 0 || index >= arrayData.length) {
        status.innerHTML = `❌ 索引 ${index} 超出范围！`;
        return;
    }
    const deleted = arrayData.splice(index, 1);
    renderArray();
    status.innerHTML = `✅ 删除成功！删除了 arr[${index}] = ${deleted[0]} (时间复杂度：O(n))`;
}

function resetArray() {
    arrayData = [10, 20, 30, 40, 50];
    renderArray();
    document.getElementById('array-status').innerHTML = '🔄 数组已重置';
}

const arrayQuizzes = [
    { q: '数组访问第 i 个元素的时间复杂度是多少？', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 0 },
    { q: '在数组末尾插入一个元素的时间复杂度是？', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 0 },
    { q: '在数组开头插入一个元素的时间复杂度是？', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 1 },
    { q: '以下哪个不是数组的特点？', options: ['连续存储', '随机访问', '动态扩容', '类型相同'], answer: 2 },
    { q: '长度为 n 的数组，有效索引范围是？', options: ['1~n', '0~n', '0~n-1', '1~n-1'], answer: 2 }
];
let arrayQuizIndex = 0;

function showArrayQuiz() {
    const quiz = arrayQuizzes[arrayQuizIndex];
    const container = document.getElementById('array-quiz');
    container.innerHTML = `<p><strong>问题 ${arrayQuizIndex + 1}:</strong> ${quiz.q}</p>
        <div class="quiz-options">${quiz.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkArrayAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`).join('')}</div>`;
}

function checkArrayAnswer(selected) {
    const quiz = arrayQuizzes[arrayQuizIndex];
    document.querySelectorAll('#array-quiz .quiz-option').forEach((opt, i) => {
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
}

function nextArrayQuiz() {
    arrayQuizIndex = (arrayQuizIndex + 1) % arrayQuizzes.length;
    showArrayQuiz();
}
// ==================== 链表 ====================
class ListNode {
    constructor(val) { this.val = val; this.next = null; }
}

let llHead = null;

function initLinkedList() {
    llHead = new ListNode(10);
    llHead.next = new ListNode(20);
    llHead.next.next = new ListNode(30);
    renderLinkedList();
    showLLQuiz();
}

function renderLinkedList() {
    const svg = document.getElementById('linkedlist-visual');
    svg.innerHTML = '';
    let current = llHead;
    let x = 50, y = 75, nodeWidth = 100, gap = 50;
    
    while (current) {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', x); rect.setAttribute('y', y - 25);
        rect.setAttribute('width', nodeWidth); rect.setAttribute('height', 50);
        rect.setAttribute('rx', 8); rect.setAttribute('class', 'll-node');
        svg.appendChild(rect);
        
        const dataText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        dataText.setAttribute('x', x + nodeWidth / 2); dataText.setAttribute('y', y + 5);
        dataText.setAttribute('text-anchor', 'middle'); dataText.setAttribute('class', 'll-data');
        dataText.textContent = current.val;
        svg.appendChild(dataText);
        
        const ptrText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        ptrText.setAttribute('x', x + nodeWidth - 15); ptrText.setAttribute('y', y + 5);
        ptrText.setAttribute('text-anchor', 'middle'); ptrText.setAttribute('class', 'll-pointer');
        ptrText.textContent = current.next ? '→' : '∅';
        svg.appendChild(ptrText);
        
        if (current.next) {
            const arrowX = x + nodeWidth + gap - 50;
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x + nodeWidth); line.setAttribute('y1', y);
            line.setAttribute('x2', arrowX); line.setAttribute('y2', y);
            line.setAttribute('class', 'll-arrow');
            svg.appendChild(line);
            
            const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            arrow.setAttribute('points', `${arrowX},${y-5} ${arrowX+10},${y} ${arrowX},${y+5}`);
            arrow.setAttribute('fill', '#764ba2');
            svg.appendChild(arrow);
        }
        
        x += nodeWidth + gap;
        current = current.next;
    }
}

function llInsertHead() {
    const value = document.getElementById('ll-value').value;
    const status = document.getElementById('ll-status');
    if (!value) { status.innerHTML = '❌ 请输入节点值'; return; }
    const newNode = new ListNode(value);
    newNode.next = llHead;
    llHead = newNode;
    renderLinkedList();
    status.innerHTML = `✅ 头插成功！插入值 "${value}" (时间复杂度：O(1))`;
}

function llInsertTail() {
    const value = document.getElementById('ll-value').value;
    const status = document.getElementById('ll-status');
    if (!value) { status.innerHTML = '❌ 请输入节点值'; return; }
    const newNode = new ListNode(value);
    if (!llHead) { llHead = newNode; }
    else {
        let current = llHead;
        while (current.next) current = current.next;
        current.next = newNode;
    }
    renderLinkedList();
    status.innerHTML = `✅ 尾插成功！插入值 "${value}" (时间复杂度：O(n))`;
}

function llInsertPos() {
    const value = document.getElementById('ll-value').value;
    const position = parseInt(document.getElementById('ll-position').value);
    const status = document.getElementById('ll-status');
    if (!value) { status.innerHTML = '❌ 请输入节点值'; return; }
    if (isNaN(position) || position < 0) { status.innerHTML = '❌ 请输入有效的位置'; return; }
    
    const newNode = new ListNode(value);
    if (position === 0) {
        newNode.next = llHead;
        llHead = newNode;
    } else {
        let current = llHead, count = 0;
        while (current && count < position - 1) { current = current.next; count++; }
        if (current) {
            newNode.next = current.next;
            current.next = newNode;
        } else { status.innerHTML = '❌ 位置超出链表长度'; return; }
    }
    renderLinkedList();
    status.innerHTML = `✅ 插入成功！在位置 ${position} 插入值 "${value}"`;
}

function llDelete() {
    const value = document.getElementById('ll-value').value;
    const status = document.getElementById('ll-status');
    if (!value) { status.innerHTML = '❌ 请输入要删除的节点值'; return; }
    if (!llHead) { status.innerHTML = '❌ 链表为空'; return; }
    
    if (llHead.val == value) {
        llHead = llHead.next;
        renderLinkedList();
        status.innerHTML = `✅ 删除成功！删除了值为 "${value}" 的头节点`;
        return;
    }
    
    let current = llHead;
    while (current.next && current.next.val != value) current = current.next;
    if (current.next) {
        current.next = current.next.next;
        renderLinkedList();
        status.innerHTML = `✅ 删除成功！删除了值为 "${value}" 的节点`;
    } else {
        status.innerHTML = `❌ 未找到值为 "${value}" 的节点`;
    }
}

function resetLinkedList() {
    llHead = new ListNode(10);
    llHead.next = new ListNode(20);
    llHead.next.next = new ListNode(30);
    renderLinkedList();
    document.getElementById('ll-status').innerHTML = '🔄 链表已重置';
}

const llQuizzes = [
    { q: '链表是否支持随机访问？', options: ['支持，O(1)', '不支持，只能顺序访问', '支持，O(log n)', '部分支持'], answer: 1 },
    { q: '在单向链表头部插入节点的时间复杂度是？', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 0 },
    { q: '反转单向链表需要的时间复杂度是？', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 1 },
    { q: '检测链表中是否有环的经典算法是？', options: ['二分查找', '快慢指针', '哈希表', '递归'], answer: 1 },
    { q: '双向链表相比单向链表的优势是？', options: ['更省空间', '可以向前遍历', '插入更快', '实现更简单'], answer: 1 }
];
let llQuizIndex = 0;

function showLLQuiz() {
    const quiz = llQuizzes[llQuizIndex];
    const container = document.getElementById('ll-quiz');
    container.innerHTML = `<p><strong>问题 ${llQuizIndex + 1}:</strong> ${quiz.q}</p>
        <div class="quiz-options">${quiz.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkLLAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`).join('')}</div>`;
}

function checkLLAnswer(selected) {
    const quiz = llQuizzes[llQuizIndex];
    document.querySelectorAll('#ll-quiz .quiz-option').forEach((opt, i) => {
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
}

function nextLLQuiz() {
    llQuizIndex = (llQuizIndex + 1) % llQuizzes.length;
    showLLQuiz();
}
// ==================== 栈 ====================
let stackData = [];

function initStack() { stackData = []; renderStack(); showStackQuiz(); }

function renderStack() {
    const container = document.getElementById('stack-visual');
    container.innerHTML = '';
    if (stackData.length === 0) {
        container.innerHTML = '<div class="stack-label">栈空</div>';
        return;
    }
    stackData.slice().reverse().forEach(item => {
        const div = document.createElement('div');
        div.className = 'stack-item';
        div.textContent = item;
        container.appendChild(div);
    });
}

function stackPush() {
    const value = document.getElementById('stack-value').value;
    const status = document.getElementById('stack-status');
    if (!value) { status.innerHTML = '❌ 请输入值'; return; }
    stackData.push(value);
    renderStack();
    status.innerHTML = `✅ 入栈成功！"${value}" 已压入栈顶 (时间复杂度：O(1))`;
}

function stackPop() {
    const status = document.getElementById('stack-status');
    if (stackData.length === 0) { status.innerHTML = '❌ 栈为空，无法出栈'; return; }
    const popped = stackData.pop();
    renderStack();
    status.innerHTML = `✅ 出栈成功！弹出栈顶元素 "${popped}" (时间复杂度：O(1))`;
}

function stackPeek() {
    const status = document.getElementById('stack-status');
    if (stackData.length === 0) { status.innerHTML = '❌ 栈为空'; return; }
    const top = stackData[stackData.length - 1];
    status.innerHTML = `📌 栈顶元素是：<strong>"${top}"</strong> (时间复杂度：O(1))`;
}

function resetStack() {
    stackData = [];
    renderStack();
    document.getElementById('stack-status').innerHTML = '🔄 栈已重置';
}

const stackQuizzes = [
    { q: '栈的特点是？', options: ['先进先出', '后进先出', '随机访问', '无序存储'], answer: 1 },
    { q: '以下哪个操作不是栈的基本操作？', options: ['push', 'pop', 'peek', 'search'], answer: 3 },
    { q: '表达式求值通常使用什么数据结构？', options: ['队列', '栈', '树', '图'], answer: 1 },
    { q: '函数调用时参数和返回值的存储使用？', options: ['堆', '栈', '队列', '哈希表'], answer: 1 },
    { q: '判断括号是否匹配的算法时间复杂度是？', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 1 }
];
let stackQuizIndex = 0;

function showStackQuiz() {
    const quiz = stackQuizzes[stackQuizIndex];
    const container = document.getElementById('stack-quiz');
    container.innerHTML = `<p><strong>问题 ${stackQuizIndex + 1}:</strong> ${quiz.q}</p>
        <div class="quiz-options">${quiz.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkStackAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`).join('')}</div>`;
}

function checkStackAnswer(selected) {
    const quiz = stackQuizzes[stackQuizIndex];
    document.querySelectorAll('#stack-quiz .quiz-option').forEach((opt, i) => {
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
}

function nextStackQuiz() {
    stackQuizIndex = (stackQuizIndex + 1) % stackQuizzes.length;
    showStackQuiz();
}

// ==================== 队列 ====================
let queueData = [];

function initQueue() { queueData = []; renderQueue(); showQueueQuiz(); }

function renderQueue() {
    const container = document.getElementById('queue-visual');
    container.innerHTML = '';
    if (queueData.length === 0) {
        container.innerHTML = '<div class="stack-label">队列空</div>';
        return;
    }
    queueData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'queue-item';
        div.textContent = item;
        container.appendChild(div);
    });
}

function queueEnqueue() {
    const value = document.getElementById('queue-value').value;
    const status = document.getElementById('queue-status');
    if (!value) { status.innerHTML = '❌ 请输入值'; return; }
    queueData.push(value);
    renderQueue();
    status.innerHTML = `✅ 入队成功！"${value}" 已添加到队尾 (时间复杂度：O(1))`;
}

function queueDequeue() {
    const status = document.getElementById('queue-status');
    if (queueData.length === 0) { status.innerHTML = '❌ 队列为空，无法出队'; return; }
    const dequeued = queueData.shift();
    renderQueue();
    status.innerHTML = `✅ 出队成功！"${dequeued}" 已从队头移除 (时间复杂度：O(n))`;
}

function queueFront() {
    const status = document.getElementById('queue-status');
    if (queueData.length === 0) { status.innerHTML = '❌ 队列为空'; return; }
    const front = queueData[0];
    status.innerHTML = `📌 队头元素是：<strong>"${front}"</strong> (时间复杂度：O(1))`;
}

function resetQueue() {
    queueData = [];
    renderQueue();
    document.getElementById('queue-status').innerHTML = '🔄 队列已重置';
}

const queueQuizzes = [
    { q: '队列的特点是？', options: ['先进先出', '后进先出', '随机访问', '无序存储'], answer: 0 },
    { q: 'BFS 遍历通常使用什么数据结构？', options: ['栈', '队列', '树', '哈希表'], answer: 1 },
    { q: '循环队列的主要优势是？', options: ['更快', '节省空间', '避免假溢出', '实现简单'], answer: 2 },
    { q: '双端队列允许在何处进行插入删除？', options: ['只能队头', '只能队尾', '两端都可以', '中间位置'], answer: 2 },
    { q: '优先队列通常用什么实现？', options: ['数组', '链表', '堆', '栈'], answer: 2 }
];
let queueQuizIndex = 0;

function showQueueQuiz() {
    const quiz = queueQuizzes[queueQuizIndex];
    const container = document.getElementById('queue-quiz');
    container.innerHTML = `<p><strong>问题 ${queueQuizIndex + 1}:</strong> ${quiz.q}</p>
        <div class="quiz-options">${quiz.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkQueueAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`).join('')}</div>`;
}

function checkQueueAnswer(selected) {
    const quiz = queueQuizzes[queueQuizIndex];
    document.querySelectorAll('#queue-quiz .quiz-option').forEach((opt, i) => {
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
}

function nextQueueQuiz() {
    queueQuizIndex = (queueQuizIndex + 1) % queueQuizzes.length;
    showQueueQuiz();
}
// ==================== 树 ====================
class TreeNode {
    constructor(val) { this.val = val; this.left = null; this.right = null; }
}

let treeRoot = null;

function initTree() {
    treeRoot = new TreeNode(50);
    treeRoot.left = new TreeNode(30);
    treeRoot.right = new TreeNode(70);
    treeRoot.left.left = new TreeNode(20);
    treeRoot.left.right = new TreeNode(40);
    treeRoot.right.left = new TreeNode(60);
    treeRoot.right.right = new TreeNode(80);
    renderTree();
    showTreeQuiz();
}

function renderTree() {
    const svg = document.getElementById('tree-visual');
    svg.innerHTML = '';
    if (!treeRoot) return;
    
    function drawNode(node, x, y, level) {
        if (!node) return;
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'tree-node');
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', x); circle.setAttribute('cy', y); circle.setAttribute('r', 25);
        g.appendChild(circle);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x); text.setAttribute('y', y + 5);
        text.setAttribute('text-anchor', 'middle'); text.textContent = node.val;
        g.appendChild(text);
        svg.appendChild(g);
        
        const offset = 80 / Math.pow(2, level);
        if (node.left) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x); line.setAttribute('y1', y + 25);
            line.setAttribute('x2', x - offset); line.setAttribute('y2', y + 70);
            line.setAttribute('class', 'tree-edge');
            svg.appendChild(line);
            drawNode(node.left, x - offset, y + 95, level + 1);
        }
        if (node.right) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x); line.setAttribute('y1', y + 25);
            line.setAttribute('x2', x + offset); line.setAttribute('y2', y + 70);
            line.setAttribute('class', 'tree-edge');
            svg.appendChild(line);
            drawNode(node.right, x + offset, y + 95, level + 1);
        }
    }
    drawNode(treeRoot, 350, 50, 0);
}

function treeInsert() {
    const value = parseInt(document.getElementById('tree-value').value);
    const status = document.getElementById('tree-status');
    if (isNaN(value)) { status.innerHTML = '❌ 请输入有效的数字'; return; }
    
    if (!treeRoot) {
        treeRoot = new TreeNode(value);
        renderTree();
        status.innerHTML = `✅ 插入成功！"${value}" 成为根节点`;
        return;
    }
    
    let current = treeRoot;
    while (true) {
        if (value < current.val) {
            if (!current.left) { current.left = new TreeNode(value); break; }
            current = current.left;
        } else {
            if (!current.right) { current.right = new TreeNode(value); break; }
            current = current.right;
        }
    }
    renderTree();
    status.innerHTML = `✅ 插入成功！"${value}" 已插入到二叉搜索树中`;
}

function treeSearch() {
    const value = parseInt(document.getElementById('tree-value').value);
    const status = document.getElementById('tree-status');
    if (isNaN(value)) { status.innerHTML = '❌ 请输入有效的数字'; return; }
    
    let current = treeRoot;
    while (current) {
        if (value === current.val) {
            status.innerHTML = `✅ 找到了！节点 "${value}" 存在于树中`;
            return;
        }
        current = value < current.val ? current.left : current.right;
    }
    status.innerHTML = `❌ 未找到！节点 "${value}" 不存在于树中`;
}

function treeDelete() {
    const status = document.getElementById('tree-status');
    status.innerHTML = '⚠️ 删除功能演示较复杂，请参考代码示例中的实现';
}

function treePreorder() {
    const result = [];
    function preorder(node) { if (node) { result.push(node.val); preorder(node.left); preorder(node.right); } }
    preorder(treeRoot);
    document.getElementById('tree-traversal-result').textContent = `前序遍历结果：${result.join(' → ')}`;
    document.getElementById('tree-status').innerHTML = '✅ 前序遍历完成（根→左→右）';
}

function treeInorder() {
    const result = [];
    function inorder(node) { if (node) { inorder(node.left); result.push(node.val); inorder(node.right); } }
    inorder(treeRoot);
    document.getElementById('tree-traversal-result').textContent = `中序遍历结果：${result.join(' → ')}`;
    document.getElementById('tree-status').innerHTML = '✅ 中序遍历完成（左→根→右），BST 的中序遍历是有序序列';
}

function treePostorder() {
    const result = [];
    function postorder(node) { if (node) { postorder(node.left); postorder(node.right); result.push(node.val); } }
    postorder(treeRoot);
    document.getElementById('tree-traversal-result').textContent = `后序遍历结果：${result.join(' → ')}`;
    document.getElementById('tree-status').innerHTML = '✅ 后序遍历完成（左→右→根）';
}

function treeLevelorder() {
    const result = [];
    if (!treeRoot) return;
    const queue = [treeRoot];
    while (queue.length > 0) {
        const node = queue.shift();
        result.push(node.val);
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
    document.getElementById('tree-traversal-result').textContent = `层序遍历结果：${result.join(' → ')}`;
    document.getElementById('tree-status').innerHTML = '✅ 层序遍历完成（从上到下，从左到右）';
}

function resetTree() {
    initTree();
    document.getElementById('tree-traversal-result').textContent = '';
    document.getElementById('tree-status').innerHTML = '🔄 树已重置';
}

const treeQuizzes = [
    { q: '二叉搜索树的中序遍历结果是？', options: ['无序的', '有序的', '逆序的', '随机的'], answer: 1 },
    { q: '深度为 h 的二叉树最多有多少个节点？', options: ['h', '2h', '2^h - 1', 'h²'], answer: 2 },
    { q: '前序遍历的顺序是？', options: ['左根右', '根左右', '左右根', '右左根'], answer: 1 },
    { q: '完全二叉树最适合用什么存储？', options: ['链表', '数组', '哈希表', '栈'], answer: 1 },
    { q: '平衡二叉树 (AVL) 的特点是？', options: ['所有节点度为 2', '左右子树高度差不超过 1', '是完全二叉树', '节点值有序'], answer: 1 }
];
let treeQuizIndex = 0;

function showTreeQuiz() {
    const quiz = treeQuizzes[treeQuizIndex];
    const container = document.getElementById('tree-quiz');
    container.innerHTML = `<p><strong>问题 ${treeQuizIndex + 1}:</strong> ${quiz.q}</p>
        <div class="quiz-options">${quiz.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkTreeAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`).join('')}</div>`;
}

function checkTreeAnswer(selected) {
    const quiz = treeQuizzes[treeQuizIndex];
    document.querySelectorAll('#tree-quiz .quiz-option').forEach((opt, i) => {
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
}

function nextTreeQuiz() {
    treeQuizIndex = (treeQuizIndex + 1) % treeQuizzes.length;
    showTreeQuiz();
}
// ==================== 图 ====================
class GraphNode {
    constructor(val) { this.val = val; this.edges = []; }
}

let graphNodes = new Map();

function initGraph() {
    graphNodes.clear();
    const nodes = ['A', 'B', 'C', 'D', 'E'];
    nodes.forEach(n => graphNodes.set(n, new GraphNode(n)));
    graphNodes.get('A').edges.push('B', 'C');
    graphNodes.get('B').edges.push('D');
    graphNodes.get('C').edges.push('D', 'E');
    graphNodes.get('D').edges.push('E');
    renderGraph();
    showGraphQuiz();
}

function renderGraph() {
    const svg = document.getElementById('graph-visual');
    svg.innerHTML = '';
    const positions = {
        'A': { x: 300, y: 50 }, 'B': { x: 150, y: 150 }, 'C': { x: 450, y: 150 },
        'D': { x: 200, y: 300 }, 'E': { x: 400, y: 300 }
    };
    
    graphNodes.forEach((node, key) => {
        const pos1 = positions[key];
        if (!pos1) return;
        node.edges.forEach(target => {
            const pos2 = positions[target];
            if (!pos2) return;
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', pos1.x); line.setAttribute('y1', pos1.y);
            line.setAttribute('x2', pos2.x); line.setAttribute('y2', pos2.y);
            line.setAttribute('class', 'graph-edge');
            svg.appendChild(line);
        });
    });
    
    graphNodes.forEach((node, key) => {
        const pos = positions[key];
        if (!pos) return;
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'graph-node');
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', pos.x); circle.setAttribute('cy', pos.y); circle.setAttribute('r', 30);
        g.appendChild(circle);
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', pos.x); text.setAttribute('y', pos.y + 5);
        text.setAttribute('text-anchor', 'middle'); text.textContent = key;
        g.appendChild(text);
        svg.appendChild(g);
    });
}

function graphAddNode() {
    const value = document.getElementById('graph-node1').value.toUpperCase();
    const status = document.getElementById('graph-status');
    if (!value) { status.innerHTML = '❌ 请输入节点名称'; return; }
    if (graphNodes.has(value)) { status.innerHTML = `❌ 节点 "${value}" 已存在`; return; }
    graphNodes.set(value, new GraphNode(value));
    renderGraph();
    status.innerHTML = `✅ 添加节点 "${value}" 成功`;
}

function graphAddEdge() {
    const v1 = document.getElementById('graph-node1').value.toUpperCase();
    const v2 = document.getElementById('graph-node2').value.toUpperCase();
    const status = document.getElementById('graph-status');
    if (!v1 || !v2) { status.innerHTML = '❌ 请输入两个节点'; return; }
    if (!graphNodes.has(v1)) { status.innerHTML = `❌ 节点 "${v1}" 不存在`; return; }
    if (!graphNodes.has(v2)) { status.innerHTML = `❌ 节点 "${v2}" 不存在`; return; }
    if (!graphNodes.get(v1).edges.includes(v2)) {
        graphNodes.get(v1).edges.push(v2);
        graphNodes.get(v2).edges.push(v1);
    }
    renderGraph();
    status.innerHTML = `✅ 添加边 "${v1}" - "${v2}" 成功`;
}

function graphDFS() {
    const visited = new Set();
    const result = [];
    function dfs(vertex) {
        if (!vertex || visited.has(vertex)) return;
        visited.add(vertex);
        result.push(vertex);
        graphNodes.get(vertex)?.edges.forEach(neighbor => dfs(neighbor));
    }
    const start = 'A';
    dfs(start);
    document.getElementById('graph-traversal-result').textContent = `DFS 遍历结果：${result.join(' → ')}`;
    document.getElementById('graph-status').innerHTML = '✅ DFS 遍历完成（深度优先）';
}

function graphBFS() {
    const visited = new Set();
    const queue = ['A'];
    const result = [];
    visited.add('A');
    while (queue.length > 0) {
        const vertex = queue.shift();
        result.push(vertex);
        graphNodes.get(vertex)?.edges.forEach(neighbor => {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        });
    }
    document.getElementById('graph-traversal-result').textContent = `BFS 遍历结果：${result.join(' → ')}`;
    document.getElementById('graph-status').innerHTML = '✅ BFS 遍历完成（广度优先）';
}

function resetGraph() {
    initGraph();
    document.getElementById('graph-traversal-result').textContent = '';
    document.getElementById('graph-status').innerHTML = '🔄 图已重置';
}

const graphQuizzes = [
    { q: '图的 DFS 遍历使用什么数据结构？', options: ['队列', '栈', '树', '哈希表'], answer: 1 },
    { q: '图的 BFS 遍历使用什么数据结构？', options: ['栈', '队列', '树', '堆'], answer: 1 },
    { q: '邻接表适合表示什么类型的图？', options: ['稠密图', '稀疏图', '完全图', '有向图'], answer: 1 },
    { q: '无向图中所有顶点的度数之和等于？', options: ['边数', '边数的 2 倍', '顶点数', '顶点数的 2 倍'], answer: 1 },
    { q: 'Dijkstra 算法用于解决什么问题？', options: ['最小生成树', '最短路径', '拓扑排序', '关键路径'], answer: 1 }
];
let graphQuizIndex = 0;

function showGraphQuiz() {
    const quiz = graphQuizzes[graphQuizIndex];
    const container = document.getElementById('graph-quiz');
    container.innerHTML = `<p><strong>问题 ${graphQuizIndex + 1}:</strong> ${quiz.q}</p>
        <div class="quiz-options">${quiz.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkGraphAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`).join('')}</div>`;
}

function checkGraphAnswer(selected) {
    const quiz = graphQuizzes[graphQuizIndex];
    document.querySelectorAll('#graph-quiz .quiz-option').forEach((opt, i) => {
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
}

function nextGraphQuiz() {
    graphQuizIndex = (graphQuizIndex + 1) % graphQuizzes.length;
    showGraphQuiz();
}
// ==================== 哈希表 ====================
class HashEntry {
    constructor(key, value) { this.key = key; this.value = value; }
}

let hashTable = [];
const HASH_SIZE = 8;

function initHash() {
    hashTable = new Array(HASH_SIZE).fill(null).map(() => []);
    renderHash();
    showHashQuiz();
}

function hashFunction(key) {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
        hash += key.charCodeAt(i);
    }
    return hash % HASH_SIZE;
}

function renderHash() {
    const container = document.getElementById('hash-visual');
    container.innerHTML = '';
    
    for (let i = 0; i < HASH_SIZE; i++) {
        const bucketDiv = document.createElement('div');
        bucketDiv.className = 'hash-bucket';
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'hash-index';
        indexDiv.textContent = i;
        bucketDiv.appendChild(indexDiv);
        
        const chainDiv = document.createElement('div');
        chainDiv.className = 'hash-chain';
        
        hashTable[i].forEach(entry => {
            const entryDiv = document.createElement('div');
            entryDiv.className = 'hash-entry';
            entryDiv.textContent = `${entry.key}:${entry.value}`;
            chainDiv.appendChild(entryDiv);
        });
        
        bucketDiv.appendChild(chainDiv);
        container.appendChild(bucketDiv);
    }
}

function hashPut() {
    const key = document.getElementById('hash-key').value;
    const value = document.getElementById('hash-value').value;
    const status = document.getElementById('hash-status');
    
    if (!key || !value) { status.innerHTML = '❌ 请输入键和值'; return; }
    
    const index = hashFunction(key);
    const bucket = hashTable[index];
    
    for (let entry of bucket) {
        if (entry.key === key) {
            entry.value = value;
            renderHash();
            status.innerHTML = `✅ 更新成功！键 "${key}" 的值已更新为 "${value}" (索引：${index})`;
            return;
        }
    }
    
    bucket.push(new HashEntry(key, value));
    renderHash();
    status.innerHTML = `✅ 插入成功！"${key}:${value}" 已插入到索引 ${index} (时间复杂度：平均 O(1))`;
}

function hashGet() {
    const key = document.getElementById('hash-key').value;
    const status = document.getElementById('hash-status');
    
    if (!key) { status.innerHTML = '❌ 请输入键'; return; }
    
    const index = hashFunction(key);
    const bucket = hashTable[index];
    
    for (let entry of bucket) {
        if (entry.key === key) {
            status.innerHTML = `✅ 查找成功！${key} = <strong>"${entry.value}"</strong> (索引：${index})`;
            return;
        }
    }
    
    status.innerHTML = `❌ 未找到！键 "${key}" 不存在于哈希表中`;
}

function hashRemove() {
    const key = document.getElementById('hash-key').value;
    const status = document.getElementById('hash-status');
    
    if (!key) { status.innerHTML = '❌ 请输入键'; return; }
    
    const index = hashFunction(key);
    const bucket = hashTable[index];
    const idx = bucket.findIndex(entry => entry.key === key);
    
    if (idx !== -1) {
        bucket.splice(idx, 1);
        renderHash();
        status.innerHTML = `✅ 删除成功！键 "${key}" 已从索引 ${index} 删除`;
    } else {
        status.innerHTML = `❌ 未找到！键 "${key}" 不存在`;
    }
}

function resetHash() {
    initHash();
    document.getElementById('hash-status').innerHTML = '🔄 哈希表已重置';
}

const hashQuizzes = [
    { q: '哈希表查找操作的平均时间复杂度是？', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 0 },
    { q: '解决哈希冲突的方法不包括？', options: ['链地址法', '开放寻址法', '再哈希法', '二分查找'], answer: 3 },
    { q: '负载因子的定义是？', options: ['桶数量/元素数量', '元素数量/桶数量', '冲突次数/元素数量', '桶数量×元素数量'], answer: 1 },
    { q: '以下哪个不是哈希表的应用场景？', options: ['快速查找', '去重', '缓存', '排序'], answer: 3 },
    { q: '好的哈希函数应该具备的特点是？', options: ['计算复杂', '均匀分布', '结果唯一', '依赖顺序'], answer: 1 }
];
let hashQuizIndex = 0;

function showHashQuiz() {
    const quiz = hashQuizzes[hashQuizIndex];
    const container = document.getElementById('hash-quiz');
    container.innerHTML = `<p><strong>问题 ${hashQuizIndex + 1}:</strong> ${quiz.q}</p>
        <div class="quiz-options">${quiz.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkHashAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`).join('')}</div>`;
}

function checkHashAnswer(selected) {
    const quiz = hashQuizzes[hashQuizIndex];
    document.querySelectorAll('#hash-quiz .quiz-option').forEach((opt, i) => {
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
}

function nextHashQuiz() {
    hashQuizIndex = (hashQuizIndex + 1) % hashQuizzes.length;
    showHashQuiz();
}

// ==================== 堆 ====================
class MinHeap {
    constructor() { this.heap = []; }
    
    getParentIndex(i) { return Math.floor((i - 1) / 2); }
    getLeftIndex(i) { return 2 * i + 1; }
    getRightIndex(i) { return 2 * i + 2; }
    
    swap(i, j) { [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]]; }
    
    insert(value) {
        this.heap.push(value);
        this.heapifyUp();
    }
    
    heapifyUp() {
        let index = this.heap.length - 1;
        while (index > 0) {
            let parentIndex = this.getParentIndex(index);
            if (this.heap[index] < this.heap[parentIndex]) {
                this.swap(index, parentIndex);
                index = parentIndex;
            } else { break; }
        }
    }
    
    extractMin() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();
        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown();
        return min;
    }
    
    heapifyDown() {
        let index = 0;
        while (this.getLeftIndex(index) < this.heap.length) {
            let smallest = index;
            let left = this.getLeftIndex(index);
            let right = this.getRightIndex(index);
            
            if (this.heap[left] < this.heap[smallest]) smallest = left;
            if (right < this.heap.length && this.heap[right] < this.heap[smallest]) smallest = right;
            
            if (smallest !== index) {
                this.swap(index, smallest);
                index = smallest;
            } else { break; }
        }
    }
    
    peek() { return this.heap.length > 0 ? this.heap[0] : null; }
}

let heap = null;

function initHeap() {
    heap = new MinHeap();
    [35, 10, 25, 5, 15, 30, 20].forEach(v => heap.insert(v));
    renderHeap();
    showHeapQuiz();
}

function renderHeap() {
    const container = document.getElementById('heap-visual');
    container.innerHTML = '';
    if (!heap || heap.heap.length === 0) {
        container.innerHTML = '<div class="stack-label">堆空</div>';
        document.getElementById('heap-array-repr').textContent = '';
        return;
    }
    
    const treeDiv = document.createElement('div');
    treeDiv.className = 'heap-tree';
    
    const levels = [];
    let levelStart = 0;
    let levelSize = 1;
    
    while (levelStart < heap.heap.length) {
        const level = [];
        for (let i = 0; i < levelSize && levelStart + i < heap.heap.length; i++) {
            level.push(heap.heap[levelStart + i]);
        }
        levels.push(level);
        levelStart += levelSize;
        levelSize *= 2;
    }
    
    levels.forEach((level, idx) => {
        const levelDiv = document.createElement('div');
        levelDiv.className = 'heap-level';
        level.forEach(val => {
            const nodeDiv = document.createElement('div');
            nodeDiv.className = 'heap-node';
            nodeDiv.textContent = val;
            levelDiv.appendChild(nodeDiv);
        });
        treeDiv.appendChild(levelDiv);
    });
    
    container.appendChild(treeDiv);
    document.getElementById('heap-array-repr').textContent = `数组表示：[${heap.heap.join(', ')}]`;
}

function heapInsert() {
    const value = parseInt(document.getElementById('heap-value').value);
    const status = document.getElementById('heap-status');
    if (isNaN(value)) { status.innerHTML = '❌ 请输入有效的数字'; return; }
    
    heap.insert(value);
    renderHeap();
    status.innerHTML = `✅ 插入成功！${value} 已插入到最小堆中 (时间复杂度：O(log n))`;
}

function heapExtract() {
    const status = document.getElementById('heap-status');
    if (!heap || heap.heap.length === 0) { status.innerHTML = '❌ 堆为空'; return; }
    
    const min = heap.extractMin();
    renderHeap();
    status.innerHTML = `✅ 提取成功！最小值是 ${min} (时间复杂度：O(log n))`;
}

function resetHeap() {
    initHeap();
    document.getElementById('heap-status').innerHTML = '🔄 堆已重置';
}

const heapQuizzes = [
    { q: '最小堆的根节点是？', options: ['最大值', '最小值', '中间值', '任意值'], answer: 1 },
    { q: '对于索引 i 的节点，其左子节点索引是？', options: ['2i', '2i+1', '2i+2', 'i+1'], answer: 1 },
    { q: '堆插入操作的时间复杂度是？', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], answer: 2 },
    { q: '堆最适合解决什么问题？', options: ['快速查找', 'TopK 问题', '精确匹配', '范围查询'], answer: 1 },
    { q: '堆排序的时间复杂度是？', options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'], answer: 2 }
];
let heapQuizIndex = 0;

function showHeapQuiz() {
    const quiz = heapQuizzes[heapQuizIndex];
    const container = document.getElementById('heap-quiz');
    container.innerHTML = `<p><strong>问题 ${heapQuizIndex + 1}:</strong> ${quiz.q}</p>
        <div class="quiz-options">${quiz.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkHeapAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`).join('')}</div>`;
}

function checkHeapAnswer(selected) {
    const quiz = heapQuizzes[heapQuizIndex];
    document.querySelectorAll('#heap-quiz .quiz-option').forEach((opt, i) => {
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
}

function nextHeapQuiz() {
    heapQuizIndex = (heapQuizIndex + 1) % heapQuizzes.length;
    showHeapQuiz();
}

// 初始化首页
document.addEventListener('DOMContentLoaded', () => {
    switchTab('home');
});
