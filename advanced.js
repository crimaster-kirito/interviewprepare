// ==================== 全局进度追踪 ====================
let progressData = {
    dllist: { correct: 0, total: 0 },
    skiplist: { correct: 0, total: 0 },
    dag: { correct: 0, total: 0 },
    trie: { correct: 0, total: 0 },
    segment: { correct: 0, total: 0 }
};

function updateProgress() {
    let totalCorrect = 0;
    let totalQuestions = 0;
    
    for (const key in progressData) {
        totalCorrect += progressData[key].correct;
        totalQuestions += progressData[key].total;
    }
    
    const percentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    document.getElementById('overall-progress').style.width = percentage + '%';
    document.getElementById('overall-progress-text').textContent = percentage + '%';
}

// 标签页切换
function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    document.querySelector(`[data-tab="${tabId}"]`)?.classList.add('active');
    document.getElementById(tabId)?.classList.add('active');
    
    // 初始化对应模块
    if (tabId === 'dllist') initDLL();
    if (tabId === 'skiplist') initSkiplist();
    if (tabId === 'dp2d') runDP();
    if (tabId === 'dag') initDAG();
    if (tabId === 'trie') initTrie();
    if (tabId === 'segment') initSegment();
    if (tabId === 'interview') loadQuestions();
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
    });
});

// ==================== 双向链表 ====================
class DoublyNode {
    constructor(val) {
        this.val = val;
        this.prev = null;
        this.next = null;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    insertHead(val) {
        const node = new DoublyNode(val);
        if (!this.head) {
            this.head = this.tail = node;
        } else {
            node.next = this.head;
            this.head.prev = node;
            this.head = node;
        }
        this.size++;
    }

    insertTail(val) {
        const node = new DoublyNode(val);
        if (!this.tail) {
            this.head = this.tail = node;
        } else {
            node.prev = this.tail;
            this.tail.next = node;
            this.tail = node;
        }
        this.size++;
    }

    deleteFirst() {
        if (!this.head) return false;
        if (this.head === this.tail) {
            this.head = this.tail = null;
        } else {
            this.head = this.head.next;
            this.head.prev = null;
        }
        this.size--;
        return true;
    }

    deleteLast() {
        if (!this.tail) return false;
        if (this.head === this.tail) {
            this.head = this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
        this.size--;
        return true;
    }

    reverse() {
        let current = this.head;
        let temp = null;
        
        while (current) {
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            current = current.prev;
        }
        
        temp = this.head;
        this.head = this.tail;
        this.tail = temp;
    }

    toArray() {
        const arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.val);
            current = current.next;
        }
        return arr;
    }
}

let dll = new DoublyLinkedList();

function initDLL() {
    dll = new DoublyLinkedList();
    dll.insertTail(10);
    dll.insertTail(20);
    dll.insertTail(30);
    renderDLL();
    showDLLQuiz();
}

function renderDLL() {
    const svg = document.getElementById('dll-visual');
    svg.innerHTML = '';
    
    const arr = dll.toArray();
    if (arr.length === 0) {
        svg.innerHTML = '<text x="350" y="75" text-anchor="middle" font-size="20" fill="#999">空链表</text>';
        return;
    }
    
    const nodeWidth = 120;
    const gap = 30;
    const startX = 50;
    const y = 75;
    
    arr.forEach((val, idx) => {
        const x = startX + idx * (nodeWidth + gap);
        
        // 节点矩形
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', x);
        rect.setAttribute('y', y - 30);
        rect.setAttribute('width', nodeWidth);
        rect.setAttribute('height', 60);
        rect.setAttribute('rx', 10);
        rect.setAttribute('class', 'll-node');
        rect.setAttribute('fill', 'white');
        rect.setAttribute('stroke', '#667eea');
        rect.setAttribute('stroke-width', '3');
        svg.appendChild(rect);
        
        // 分隔线（prev | data | next）
        const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line1.setAttribute('x1', x + 40);
        line1.setAttribute('y1', y - 30);
        line1.setAttribute('x2', x + 40);
        line1.setAttribute('y2', y + 30);
        line1.setAttribute('stroke', '#667eea');
        line1.setAttribute('stroke-width', '2');
        svg.appendChild(line1);
        
        const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line2.setAttribute('x1', x + 80);
        line2.setAttribute('y1', y - 30);
        line2.setAttribute('x2', x + 80);
        line2.setAttribute('y2', y + 30);
        line2.setAttribute('stroke', '#667eea');
        line2.setAttribute('stroke-width', '2');
        svg.appendChild(line2);
        
        // 数据
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x + 60);
        text.setAttribute('y', y + 5);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '16');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('fill', '#495057');
        text.textContent = val;
        svg.appendChild(text);
        
        // prev 指针
        const prevText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        prevText.setAttribute('x', x + 20);
        prevText.setAttribute('y', y + 5);
        prevText.setAttribute('text-anchor', 'middle');
        prevText.setAttribute('font-size', '14');
        prevText.setAttribute('fill', '#764ba2');
        prevText.textContent = idx === 0 ? '∅' : '←';
        svg.appendChild(prevText);
        
        // next 指针
        const nextText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        nextText.setAttribute('x', x + 100);
        nextText.setAttribute('y', y + 5);
        nextText.setAttribute('text-anchor', 'middle');
        nextText.setAttribute('font-size', '14');
        nextText.setAttribute('fill', '#764ba2');
        nextText.textContent = idx === arr.length - 1 ? '∅' : '→';
        svg.appendChild(nextText);
        
        // 箭头
        if (idx < arr.length - 1) {
            const arrowX = x + nodeWidth + gap - 15;
            const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            arrow.setAttribute('points', `${arrowX},${y-8} ${arrowX+15},${y} ${arrowX},${y+8}`);
            arrow.setAttribute('fill', '#764ba2');
            svg.appendChild(arrow);
        }
    });
}

function dllOperate() {
    const value = document.getElementById('dll-value').value;
    const operation = document.getElementById('dll-operation').value;
    const status = document.getElementById('dll-status');
    
    switch(operation) {
        case 'head':
            if (!value) {
                status.innerHTML = '❌ 请输入节点值';
                return;
            }
            dll.insertHead(value);
            renderDLL();
            status.innerHTML = `✅ 头插成功！插入值 "${value}" (时间复杂度：O(1))`;
            break;
            
        case 'tail':
            if (!value) {
                status.innerHTML = '❌ 请输入节点值';
                return;
            }
            dll.insertTail(value);
            renderDLL();
            status.innerHTML = `✅ 尾插成功！插入值 "${value}" (时间复杂度：O(1))`;
            break;
            
        case 'delete-first':
            if (dll.deleteFirst()) {
                renderDLL();
                status.innerHTML = `✅ 删除首节点成功 (时间复杂度：O(1))`;
            } else {
                status.innerHTML = '❌ 链表为空，无法删除';
            }
            break;
            
        case 'delete-last':
            if (dll.deleteLast()) {
                renderDLL();
                status.innerHTML = `✅ 删除尾节点成功 (时间复杂度：O(1))`;
            } else {
                status.innerHTML = '❌ 链表为空，无法删除';
            }
            break;
            
        case 'reverse':
            dll.reverse();
            renderDLL();
            status.innerHTML = `✅ 反转成功！双向链表可通过交换 prev 和 next 指针实现反转`;
            break;
    }
}

function resetDLL() {
    initDLL();
    document.getElementById('dll-status').innerHTML = '🔄 链表已重置';
}
// ==================== 双向链表练习题 ====================
const dllQuizzes = [
    {
        q: '双向链表相比单向链表的主要优势是？',
        options: ['节省空间', '可以向前遍历', '插入更快', '实现更简单'],
        answer: 1,
        explanation: '<strong>解析：</strong>双向链表每个节点多了一个 prev 指针指向前驱节点，因此可以从任意节点向前或向后遍历。这使得在某些场景下（如删除已知节点、反向遍历）效率更高。代价是每个节点需要额外的空间存储 prev 指针。'
    },
    {
        q: '在双向链表中删除一个已知节点（已有该节点的引用），时间复杂度是？',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        answer: 0,
        explanation: '<strong>解析：</strong>双向链表删除已知节点只需修改该节点的前驱和后继节点的指针：node.prev.next = node.next 和 node.next.prev = node.prev。不需要遍历查找，因此是 O(1)。而单向链表删除节点需要找到前驱节点，需要 O(n)。'
    },
    {
        q: '实现 LRU 缓存最适合的数据结构组合是？',
        options: ['数组 + 哈希表', '单向链表 + 哈希表', '双向链表 + 哈希表', '栈 + 队列'],
        answer: 2,
        explanation: '<strong>解析：</strong>LRU 缓存需要支持：1) O(1) 查找（哈希表）；2) O(1) 删除最近使用的元素并移到头部（双向链表）。双向链表可以在 O(1) 时间内删除任意已知节点并插入到头部，配合哈希表存储 key 到节点的映射，完美实现 LRU 的所有操作都为 O(1)。'
    },
    {
        q: '检测链表中是否有环的经典算法是？',
        options: ['二分查找', '快慢指针', '哈希表', '递归'],
        answer: 1,
        explanation: '<strong>解析：</strong>快慢指针（Floyd 判圈算法）：慢指针每次走一步，快指针每次走两步。如果链表有环，快指针最终会追上慢指针并相遇。时间复杂度 O(n)，空间复杂度 O(1)。也可以用哈希表记录访问过的节点，但需要 O(n) 空间。'
    },
    {
        q: '反转双向链表的正确方法是？',
        options: ['重新创建新链表', '交换每个节点的 prev 和 next 指针', '只能从头开始逐个反转', '无法原地反转'],
        answer: 1,
        explanation: '<strong>解析：</strong>反转双向链表最优雅的方法是遍历链表，对每个节点交换其 prev 和 next 指针。最后交换 head 和 tail 指针即可。代码简洁且效率高：temp = curr.prev; curr.prev = curr.next; curr.next = temp;'
    }
];

let dllQuizIndex = 0;

function showDLLQuiz() {
    const quiz = dllQuizzes[dllQuizIndex];
    const container = document.getElementById('dll-quiz');
    container.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-question">问题 ${dllQuizIndex + 1}/${dllQuizzes.length}: ${quiz.q}</div>
            <div class="quiz-options">
                ${quiz.options.map((opt, i) => 
                    `<div class="quiz-option" onclick="checkDLLAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`
                ).join('')}
            </div>
        </div>
    `;
    document.getElementById('dll-explanation').classList.remove('show');
}

function checkDLLAnswer(selected) {
    const quiz = dllQuizzes[dllQuizIndex];
    const options = document.querySelectorAll('#dll-quiz .quiz-option');
    
    options.forEach((opt, i) => {
        opt.style.pointerEvents = 'none'; // 禁用再次点击
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
    
    // 更新进度
    progressData.dllist.total++;
    if (selected === quiz.answer) {
        progressData.dllist.correct++;
    }
    updateProgress();
    
    // 显示解析
    const explanationPanel = document.getElementById('dll-explanation');
    explanationPanel.innerHTML = `
        <h4>${selected === quiz.answer ? '✅ 回答正确！' : '❌ 回答错误'}</h4>
        <p>${quiz.explanation}</p>
        <button onclick="nextDLLQuiz()" style="margin-top:10px;padding:8px 20px;background:#667eea;color:white;border:none;border-radius:6px;cursor:pointer;">下一题</button>
    `;
    explanationPanel.classList.add('show');
}

function nextDLLQuiz() {
    dllQuizIndex = (dllQuizIndex + 1) % dllQuizzes.length;
    showDLLQuiz();
}

// ==================== 跳表 ====================
class SkipNode {
    constructor(val, level) {
        this.val = val;
        this.forward = new Array(level + 1).fill(null);
    }
}

class SkipList {
    constructor() {
        this.maxLevel = 8;
        this.level = 0;
        this.header = new SkipNode(-1, this.maxLevel);
        this.p = 0.5;
    }

    randomLevel() {
        let lvl = 0;
        while (Math.random() < this.p && lvl < this.maxLevel) {
            lvl++;
        }
        return lvl;
    }

    insert(val) {
        const update = new Array(this.maxLevel + 1).fill(null);
        let current = this.header;
        
        // 找到每个层应该插入的位置
        for (let i = this.level; i >= 0; i--) {
            while (current.forward[i] && current.forward[i].val < val) {
                current = current.forward[i];
            }
            update[i] = current;
        }
        
        // 随机生成新节点的层数
        const newLevel = this.randomLevel();
        
        // 如果新节点层数超过当前最大层数，更新 header 到该层
        if (newLevel > this.level) {
            for (let i = this.level + 1; i <= newLevel; i++) {
                update[i] = this.header;
            }
            this.level = newLevel;
        }
        
        // 创建新节点并插入
        const newNode = new SkipNode(val, newLevel);
        for (let i = 0; i <= newLevel; i++) {
            newNode.forward[i] = update[i].forward[i];
            update[i].forward[i] = newNode;
        }
        
        return newLevel;
    }

    search(val) {
        let current = this.header;
        for (let i = this.level; i >= 0; i--) {
            while (current.forward[i] && current.forward[i].val < val) {
                current = current.forward[i];
            }
        }
        current = current.forward[0];
        return current && current.val === val;
    }

    getAllNodes() {
        const nodes = [];
        let current = this.header.forward[0];
        while (current) {
            nodes.push(current);
            current = current.forward[0];
        }
        return nodes;
    }
}

let skiplist = new SkipList();

function initSkiplist() {
    skiplist = new SkipList();
    // 插入一些初始值
    [10, 30, 50, 70, 90].forEach(v => skiplist.insert(v));
    renderSkiplist();
    showSkiplistQuiz();
}

function renderSkiplist() {
    const svg = document.getElementById('skiplist-visual');
    svg.innerHTML = '';
    
    const nodes = skiplist.getAllNodes();
    if (nodes.length === 0) {
        svg.innerHTML = '<text x="350" y="150" text-anchor="middle" font-size="20" fill="#999">空跳表</text>';
        return;
    }
    
    const nodeWidth = 60;
    const gap = 40;
    const startX = 80;
    const levelHeight = 50;
    
    // 绘制每一层
    for (let lvl = skiplist.level; lvl >= 0; lvl--) {
        const y = 40 + (skiplist.level - lvl) * levelHeight;
        
        // 层号标签
        const levelText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        levelText.setAttribute('x', 20);
        levelText.setAttribute('y', y + 5);
        levelText.setAttribute('font-size', '12');
        levelText.setAttribute('fill', '#764ba2');
        levelText.setAttribute('font-weight', 'bold');
        levelText.textContent = `L${lvl}`;
        svg.appendChild(levelText);
        
        // 绘制该层的节点和边
        let current = skiplist.header.forward[lvl] || null;
        let prevX = 40;
        
        while (current) {
            const idx = nodes.findIndex(n => n === current);
            const x = startX + idx * (nodeWidth + gap);
            
            // 只在该层存在的节点才绘制
            if (lvl <= skiplist.getMaxLevel && current.forward[lvl]) {
                // 绘制连线
                const nextInLevel = current.forward[lvl];
                if (nextInLevel) {
                    const nextIdx = nodes.findIndex(n => n === nextInLevel);
                    const nextX = startX + nextIdx * (nodeWidth + gap);
                    
                    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                    line.setAttribute('x1', x + nodeWidth / 2);
                    line.setAttribute('y1', y);
                    line.setAttribute('x2', nextX + nodeWidth / 2);
                    line.setAttribute('y2', y);
                    line.setAttribute('stroke', lvl === 0 ? '#667eea' : '#f5576c');
                    line.setAttribute('stroke-width', lvl === 0 ? '2' : '1.5');
                    line.setAttribute('stroke-dasharray', lvl === 0 ? '0' : '5,3');
                    svg.appendChild(line);
                }
            }
            
            current = current.forward[0];
        }
    }
    
    // 绘制节点（在所有层之上）
    nodes.forEach((node, idx) => {
        const x = startX + idx * (nodeWidth + gap);
        const y = 40 + (skiplist.level) * levelHeight;
        
        // 计算节点高度（跨越的层数）
        const nodeHeight = 30 + node.forward.length * levelHeight;
        
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', x);
        rect.setAttribute('y', y - nodeHeight + 30);
        rect.setAttribute('width', nodeWidth);
        rect.setAttribute('height', nodeHeight);
        rect.setAttribute('rx', 8);
        rect.setAttribute('fill', 'white');
        rect.setAttribute('stroke', '#667eea');
        rect.setAttribute('stroke-width', '2');
        svg.appendChild(rect);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x + nodeWidth / 2);
        text.setAttribute('y', y + 5);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '14');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('fill', '#495057');
        text.textContent = node.val;
        svg.appendChild(text);
    });
}

// 添加获取最大层数的方法
SkipList.prototype.getMaxLevel = function() {
    return this.level;
};

function skiplistInsert() {
    const value = parseInt(document.getElementById('skiplist-value').value);
    const status = document.getElementById('skiplist-status');
    
    if (isNaN(value)) {
        status.innerHTML = '❌ 请输入有效的数字';
        return;
    }
    
    const level = skiplist.insert(value);
    renderSkiplist();
    status.innerHTML = `✅ 插入成功！值 ${value} 被插入到 ${level + 1} 层 (随机生成)`;
}

function skiplistSearch() {
    const value = parseInt(document.getElementById('skiplist-value').value);
    const status = document.getElementById('skiplist-status');
    
    if (isNaN(value)) {
        status.innerHTML = '❌ 请输入有效的数字';
        return;
    }
    
    const found = skiplist.search(value);
    status.innerHTML = found 
        ? `✅ 找到了！值 ${value} 存在于跳表中` 
        : `❌ 未找到！值 ${value} 不存在于跳表中`;
}

function resetSkiplist() {
    initSkiplist();
    document.getElementById('skiplist-status').innerHTML = '🔄 跳表已重置';
}
// ==================== 跳表练习题 ====================
const skiplistQuizzes = [
    {
        q: '跳表的查找时间复杂度是？',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
        answer: 2,
        explanation: '<strong>解析：</strong>跳表通过多层索引结构实现 O(log n) 的查找。每层是下层的稀疏子集，高层可以"跳过"大量元素。期望层数为 log₂n，每层最多遍历常数个节点，因此总时间复杂度为 O(log n)。这与平衡二叉树相当，但实现更简单。'
    },
    {
        q: '跳表中新节点的层数是如何确定的？',
        options: ['固定为 1 层', '等于当前最大层数', '随机生成', '根据节点值计算'],
        answer: 2,
        explanation: '<strong>解析：</strong>跳表使用随机化策略确定新节点的层数。通常使用概率 p=0.5，每次有 50% 的概率增加一层。这样保证了：约 50% 的节点是 1 层，25% 是 2 层，12.5% 是 3 层... 这种随机平衡避免了复杂的再平衡操作，是跳表的核心创新。'
    },
    {
        q: '跳表相比平衡二叉树 (如红黑树) 的优势是？',
        options: ['查找更快', '空间更省', '实现更简单，易并发', '支持更多操作'],
        answer: 2,
        explanation: '<strong>解析：</strong>跳表的最大优势是实现简单，不需要像红黑树那样处理复杂的旋转和颜色调整。此外，跳表的局部修改特性使其更容易实现并发控制（锁粒度更小）。Redis 的有序集合就使用跳表而非红黑树。'
    },
    {
        q: '跳表的空间复杂度是？',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answer: 2,
        expression: '<strong>解析：</strong>虽然每个节点可能有多个前向指针，但由于随机化策略，期望总指针数是 n + n/2 + n/4 + n/8 + ... = 2n，因此期望空间复杂度是 O(n)。这是"空间换时间"的典型应用。'
    },
    {
        q: '以下哪个不是跳表的典型应用场景？',
        options: ['Redis 有序集合', '数据库索引', '哈希表底层实现', '范围查询'],
        answer: 2,
        explanation: '<strong>解析：</strong>跳表保持元素有序，适合范围查询，被 Redis 用作有序集合的底层实现，也可用于数据库索引。但哈希表不要求有序，且平均 O(1) 的查找优于跳表的 O(log n)，所以跳表不会用作哈希表的底层实现。'
    }
];

let skiplistQuizIndex = 0;

function showSkiplistQuiz() {
    const quiz = skiplistQuizzes[skiplistQuizIndex];
    const container = document.getElementById('skiplist-quiz');
    container.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-question">问题 ${skiplistQuizIndex + 1}/${skiplistQuizzes.length}: ${quiz.q}</div>
            <div class="quiz-options">
                ${quiz.options.map((opt, i) => 
                    `<div class="quiz-option" onclick="checkSkiplistAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`
                ).join('')}
            </div>
        </div>
    `;
    document.getElementById('skiplist-explanation').classList.remove('show');
}

function checkSkiplistAnswer(selected) {
    const quiz = skiplistQuizzes[skiplistQuizIndex];
    const options = document.querySelectorAll('#skiplist-quiz .quiz-option');
    
    options.forEach((opt, i) => {
        opt.style.pointerEvents = 'none';
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
    
    progressData.skiplist.total++;
    if (selected === quiz.answer) {
        progressData.skiplist.correct++;
    }
    updateProgress();
    
    const explanationPanel = document.getElementById('skiplist-explanation');
    explanationPanel.innerHTML = `
        <h4>${selected === quiz.answer ? '✅ 回答正确！' : '❌ 回答错误'}</h4>
        <p>${quiz.explanation}</p>
        <button onclick="nextSkiplistQuiz()" style="margin-top:10px;padding:8px 20px;background:#667eea;color:white;border:none;border-radius:6px;cursor:pointer;">下一题</button>
    `;
    explanationPanel.classList.add('show');
}

function nextSkiplistQuiz() {
    skiplistQuizIndex = (skiplistQuizIndex + 1) % skiplistQuizzes.length;
    showSkiplistQuiz();
}

// ==================== 二维数组 DP 可视化 ====================
let dpGrid = [];
let dpSteps = [];

function runDP() {
    const problemType = document.getElementById('dp-problem').value;
    const input1 = document.getElementById('dp-input1').value;
    const input2 = document.getElementById('dp-input2').value;
    const statusDiv = document.getElementById('dp-status');
    const gridDiv = document.getElementById('dp-grid');
    
    dpSteps = [];
    
    if (problemType === 'lcs') {
        solveLCS(input1, input2);
        statusDiv.innerHTML = `✅ LCS 完成！最长公共子序列长度为 <strong>${dpGrid[input1.length][input2.length]}</strong>`;
    } else if (problemType === 'edit') {
        solveEditDistance(input1, input2);
        statusDiv.innerHTML = `✅ 编辑距离计算完成！从 "${input1}" 到 "${input2}" 需要 <strong>${dpGrid[input1.length][input2.length]}</strong> 步`;
    } else if (problemType === 'paths') {
        const m = parseInt(input1) || 3;
        const n = parseInt(input2) || 4;
        solveUniquePaths(m, n);
        statusDiv.innerHTML = `✅ 不同路径计算完成！${m}×${n} 网格共有 <strong>${dpGrid[m-1][n-1]}</strong> 条不同路径`;
    }
    
    renderDPGrid(input1, input2, problemType);
}

function solveLCS(text1, text2) {
    const m = text1.length, n = text2.length;
    dpGrid = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (text1[i - 1] === text2[j - 1]) {
                dpGrid[i][j] = dpGrid[i - 1][j - 1] + 1;
                dpSteps.push({i, j, val: dpGrid[i][j], reason: `字符匹配：${text1[i-1]}`});
            } else {
                dpGrid[i][j] = Math.max(dpGrid[i - 1][j], dpGrid[i][j - 1]);
                dpSteps.push({i, j, val: dpGrid[i][j], reason: `取最大值：max(${dpGrid[i-1][j]}, ${dpGrid[i][j-1]})`});
            }
        }
    }
}

function solveEditDistance(word1, word2) {
    const m = word1.length, n = word2.length;
    dpGrid = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
    
    // 初始化边界
    for (let i = 0; i <= m; i++) dpGrid[i][0] = i;
    for (let j = 0; j <= n; j++) dpGrid[0][j] = j;
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                dpGrid[i][j] = dpGrid[i - 1][j - 1];
                dpSteps.push({i, j, val: dpGrid[i][j], reason: `字符相同：${word1[i-1]}`});
            } else {
                dpGrid[i][j] = Math.min(
                    dpGrid[i - 1][j] + 1,     // 删除
                    dpGrid[i][j - 1] + 1,     // 插入
                    dpGrid[i - 1][j - 1] + 1  // 替换
                );
                dpSteps.push({i, j, val: dpGrid[i][j], reason: `最小编辑：min(删除，插入，替换)`});
            }
        }
    }
}

function solveUniquePaths(m, n) {
    dpGrid = Array(m).fill(null).map(() => Array(n).fill(1));
    
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dpGrid[i][j] = dpGrid[i - 1][j] + dpGrid[i][j - 1];
            dpSteps.push({i, j, val: dpGrid[i][j], reason: `从上或从左：${dpGrid[i-1][j]} + ${dpGrid[i][j-1]}`});
        }
    }
}

function renderDPGrid(input1, input2, problemType) {
    const gridDiv = document.getElementById('dp-grid');
    gridDiv.innerHTML = '';
    
    const rows = dpGrid.length;
    const cols = dpGrid[0].length;
    
    const grid = document.createElement('div');
    grid.className = 'dp-grid';
    grid.style.gridTemplateColumns = `repeat(${cols}, 60px)`;
    
    // 第一行：列标题
    grid.appendChild(createDPCell('', 'header'));
    if (problemType === 'paths') {
        for (let j = 0; j < cols; j++) {
            grid.appendChild(createDPCell(j, 'header'));
        }
    } else {
        for (let j = 0; j < cols; j++) {
            grid.appendChild(createDPCell(j === 0 ? '' : input2[j-1], 'header'));
        }
    }
    
    // 数据行
    for (let i = 0; i < rows; i++) {
        // 行标题
        if (problemType === 'paths') {
            grid.appendChild(createDPCell(i, 'header'));
        } else {
            grid.appendChild(createDPCell(i === 0 ? '' : input1[i-1], 'header'));
        }
        
        // 数据单元格
        for (let j = 0; j < cols; j++) {
            grid.appendChild(createDPCell(dpGrid[i][j]));
        }
    }
    
    gridDiv.appendChild(grid);
}

function createDPCell(content, type = '') {
    const cell = document.createElement('div');
    cell.className = 'dp-cell' + (type ? ' ' + type : '');
    cell.textContent = content;
    return cell;
}
// ==================== DAG 拓扑排序 ====================
class GraphNode {
    constructor(val) {
        this.val = val;
        this.edges = [];
        this.inDegree = 0;
    }
}

let dagNodes = new Map();
let dagPositions = {};

function initDAG() {
    const preset = document.getElementById('dag-preset').value;
    dagNodes.clear();
    dagPositions = {};
    
    if (preset === 'course') {
        // 课程表示例：0->1, 0->2, 1->3, 2->3, 3->4
        const nodes = ['0', '1', '2', '3', '4'];
        const edges = [['0','1'], ['0','2'], ['1','3'], ['2','3'], ['3','4']];
        
        nodes.forEach(n => dagNodes.set(n, new GraphNode(n)));
        edges.forEach(([from, to]) => {
            dagNodes.get(from).edges.push(to);
            dagNodes.get(to).inDegree++;
        });
        
        dagPositions = {
            '0': {x: 350, y: 50},
            '1': {x: 200, y: 150},
            '2': {x: 500, y: 150},
            '3': {x: 350, y: 250},
            '4': {x: 350, y: 350}
        };
    } else if (preset === 'build') {
        // 编译依赖示例
        const nodes = ['main', 'utils', 'config', 'db', 'api'];
        const edges = [['config','utils'], ['config','db'], ['utils','api'], ['db','api'], ['api','main']];
        
        nodes.forEach(n => dagNodes.set(n, new GraphNode(n)));
        edges.forEach(([from, to]) => {
            dagNodes.get(from).edges.push(to);
            dagNodes.get(to).inDegree++;
        });
        
        dagPositions = {
            'config': {x: 350, y: 50},
            'utils': {x: 200, y: 150},
            'db': {x: 500, y: 150},
            'api': {x: 350, y: 250},
            'main': {x: 350, y: 350}
        };
    }
    
    renderDAG();
    showDAGQuiz();
}

function renderDAG(highlight = []) {
    const svg = document.getElementById('dag-visual');
    svg.innerHTML = '';
    
    // 绘制边
    dagNodes.forEach((node, key) => {
        const pos1 = dagPositions[key];
        if (!pos1) return;
        
        node.edges.forEach(target => {
            const pos2 = dagPositions[target];
            if (!pos2) return;
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', pos1.x);
            line.setAttribute('y1', pos1.y);
            line.setAttribute('x2', pos2.x);
            line.setAttribute('y2', pos2.y);
            line.setAttribute('class', 'graph-edge');
            svg.appendChild(line);
            
            // 箭头
            const angle = Math.atan2(pos2.y - pos1.y, pos2.x - pos1.x);
            const arrowX = pos2.x - 35 * Math.cos(angle);
            const arrowY = pos2.y - 35 * Math.sin(angle);
            const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            arrow.setAttribute('points', 
                `${arrowX},${arrowY-6} ${arrowX+12},${arrowY} ${arrowX},${arrowY+6}`);
            arrow.setAttribute('fill', '#764ba2');
            svg.appendChild(arrow);
        });
    });
    
    // 绘制节点
    dagNodes.forEach((node, key) => {
        const pos = dagPositions[key];
        if (!pos) return;
        
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'graph-node');
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', pos.x);
        circle.setAttribute('cy', pos.y);
        circle.setAttribute('r', 35);
        if (highlight.includes(key)) {
            circle.setAttribute('fill', '#f5576c');
            circle.setAttribute('stroke', '#f5576c');
        } else {
            circle.setAttribute('fill', 'white');
            circle.setAttribute('stroke', '#667eea');
        }
        circle.setAttribute('stroke-width', '3');
        g.appendChild(circle);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', pos.x);
        text.setAttribute('y', pos.y + 5);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '18');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('fill', highlight.includes(key) ? 'white' : '#495057');
        text.textContent = node.val;
        g.appendChild(text);
        
        // 入度标签
        const inDegText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        inDegText.setAttribute('x', pos.x + 25);
        inDegText.setAttribute('y', pos.y - 25);
        inDegText.setAttribute('font-size', '12');
        inDegText.setAttribute('fill', '#f5576c');
        inDegText.setAttribute('font-weight', 'bold');
        inDegText.textContent = `入度:${node.inDegree}`;
        g.appendChild(inDegText);
        
        svg.appendChild(g);
    });
}

function topoSort() {
    const status = document.getElementById('dag-status');
    const resultDiv = document.getElementById('topo-result');
    
    // Kahn 算法
    const inDegree = new Map();
    dagNodes.forEach((node, key) => {
        inDegree.set(key, node.inDegree);
    });
    
    const queue = [];
    dagNodes.forEach((node, key) => {
        if (node.inDegree === 0) queue.push(key);
    });
    
    const result = [];
    let step = 0;
    
    while (queue.length > 0) {
        const node = queue.shift();
        result.push(node);
        step++;
        
        renderDAG([node]);
        
        const neighbors = dagNodes.get(node).edges;
        for (const neighbor of neighbors) {
            inDegree.set(neighbor, inDegree.get(neighbor) - 1);
            if (inDegree.get(neighbor) === 0) {
                queue.push(neighbor);
            }
        }
    }
    
    if (result.length === dagNodes.size) {
        status.innerHTML = `✅ 拓扑排序成功！该图是 DAG（有向无环图）`;
        resultDiv.innerHTML = `拓扑序：${result.join(' → ')}`;
        resultDiv.style.background = '#d4edda';
        resultDiv.style.borderLeftColor = '#28a745';
    } else {
        status.innerHTML = `❌ 检测到环！无法完成拓扑排序`;
        resultDiv.innerHTML = '图中存在环，不是 DAG';
        resultDiv.style.background = '#f8d7da';
        resultDiv.style.borderLeftColor = '#dc3545';
    }
}

function detectCycle() {
    const status = document.getElementById('dag-status');
    
    // DFS 检测环
    const visited = new Map(); // 0:未访问 1:访问中 2:已访问
    dagNodes.forEach((_, key) => visited.set(key, 0));
    
    let hasCycle = false;
    
    function dfs(node) {
        if (visited.get(node) === 1) return true; // 遇到正在访问的节点，有环
        if (visited.get(node) === 2) return false;
        
        visited.set(node, 1);
        const neighbors = dagNodes.get(node).edges;
        for (const neighbor of neighbors) {
            if (dfs(neighbor)) return true;
        }
        visited.set(node, 2);
        return false;
    }
    
    dagNodes.forEach((_, key) => {
        if (visited.get(key) === 0 && dfs(key)) {
            hasCycle = true;
        }
    });
    
    if (hasCycle) {
        status.innerHTML = '❌ 检测到环！该图不是 DAG';
    } else {
        status.innerHTML = '✅ 无环！该图是 DAG（有向无环图），可以进行拓扑排序';
    }
}

function resetDAG() {
    initDAG();
    document.getElementById('dag-status').innerHTML = '🔄 图已重置';
    document.getElementById('topo-result').innerHTML = '';
}
// ==================== DAG 练习题 ====================
const dagQuizzes = [
    {
        q: '以下哪个场景不适合用 DAG 建模？',
        options: ['课程依赖关系', '项目任务调度', '社交网络好友关系', '编译器优化顺序'],
        answer: 2,
        explanation: '<strong>解析：</strong>社交网络的好友关系通常是无向的（A 是 B 的好友则 B 也是 A 的好友），且可能存在环（A→B→C→A）。而 DAG 要求有向且无环，适合表示依赖关系、先后顺序等场景。'
    },
    {
        q: '拓扑排序的时间复杂度是？',
        options: ['O(1)', 'O(V)', 'O(V+E)', 'O(V²)'],
        answer: 2,
        explanation: '<strong>解析：</strong>Kahn 算法需要遍历所有节点计算入度 O(V)，然后每个节点和每条边各访问一次，总时间复杂度 O(V+E)。DFS 方法同样是 O(V+E)，因为每个节点和边都只访问一次。'
    },
    {
        q: '如果一个有向图可以完成拓扑排序，说明该图？',
        options: ['是完全图', '是连通图', '是无环图 (DAG)', '是二叉树'],
        answer: 2,
        explanation: '<strong>解析：</strong>拓扑排序存在的充要条件是该图是有向无环图 (DAG)。如果图中存在环，则环上的节点谁也不能排在谁前面，无法形成线性序列。因此能完成拓扑排序就意味着图中无环。'
    },
    {
        q: 'Kahn 算法的核心思想是？',
        options: ['深度优先搜索', '不断删除入度为 0 的节点', '不断删除出度为 0 的节点', '寻找最短路径'],
        answer: 1,
        explanation: '<strong>解析：</strong>Kahn 算法基于贪心思想：每次选择入度为 0 的节点（没有前驱，可以立即执行），将其加入结果序列，然后删除该节点及其所有出边（将邻接点入度减 1）。重复此过程直到所有节点都被处理或发现环。'
    },
    {
        q: '课程表问题（判断能否完成所有课程）本质上是检测什么？',
        options: ['图的连通性', '图中是否有环', '最短路径', '最小生成树'],
        answer: 1,
        explanation: '<strong>解析：</strong>课程依赖关系构成有向图，如果能完成所有课程，说明可以找到一个合法的学习顺序（拓扑序），即图中无环。反之，如果存在环（如 A 依赖 B，B 依赖 A），则无法完成。这是典型的环检测问题。'
    }
];

let dagQuizIndex = 0;

function showDAGQuiz() {
    const quiz = dagQuizzes[dagQuizIndex];
    const container = document.getElementById('dag-quiz');
    container.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-question">问题 ${dagQuizIndex + 1}/${dagQuizzes.length}: ${quiz.q}</div>
            <div class="quiz-options">
                ${quiz.options.map((opt, i) => 
                    `<div class="quiz-option" onclick="checkDAGAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`
                ).join('')}
            </div>
        </div>
    `;
    document.getElementById('dag-explanation').classList.remove('show');
}

function checkDAGAnswer(selected) {
    const quiz = dagQuizzes[dagQuizIndex];
    const options = document.querySelectorAll('#dag-quiz .quiz-option');
    
    options.forEach((opt, i) => {
        opt.style.pointerEvents = 'none';
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
    
    progressData.dag.total++;
    if (selected === quiz.answer) {
        progressData.dag.correct++;
    }
    updateProgress();
    
    const explanationPanel = document.getElementById('dag-explanation');
    explanationPanel.innerHTML = `
        <h4>${selected === quiz.answer ? '✅ 回答正确！' : '❌ 回答错误'}</h4>
        <p>${quiz.explanation}</p>
        <button onclick="nextDAGQuiz()" style="margin-top:10px;padding:8px 20px;background:#667eea;color:white;border:none;border-radius:6px;cursor:pointer;">下一题</button>
    `;
    explanationPanel.classList.add('show');
}

function nextDAGQuiz() {
    dagQuizIndex = (dagQuizIndex + 1) % dagQuizzes.length;
    showDAGQuiz();
}

// ==================== Trie 字典树 ====================
class TrieNode {
    constructor() {
        this.children = {};
        this.isEnd = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let node = this.root;
        for (const char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }
        node.isEnd = true;
    }

    search(word) {
        let node = this.root;
        for (const char of word) {
            if (!node.children[char]) return false;
            node = node.children[char];
        }
        return node.isEnd;
    }

    startsWith(prefix) {
        let node = this.root;
        for (const char of prefix) {
            if (!node.children[char]) return false;
            node = node.children[char];
        }
        return true;
    }
}

let trie = new Trie();
let trieWords = [];

function initTrie() {
    trie = new Trie();
    trieWords = ['app', 'apple', 'application', 'apply', 'apt'];
    trieWords.forEach(word => trie.insert(word));
    renderTrie();
    showTrieQuiz();
}

function renderTrie() {
    const svg = document.getElementById('trie-visual');
    svg.innerHTML = '';
    
    let nodeId = 0;
    const positions = {};
    
    function bfsLayout() {
        const queue = [{node: trie.root, x: 350, y: 50, depth: 0}];
        const levelWidths = [1, 2, 4, 8, 16];
        
        while (queue.length > 0) {
            const {node, x, y, depth} = queue.shift();
            const id = nodeId++;
            positions[id] = {x, y};
            
            const chars = Object.keys(node.children).sort();
            const childWidth = 600 / Math.max(chars.length, 1);
            
            chars.forEach((char, idx) => {
                const childNode = node.children[char];
                const childX = x - (chars.length - 1) * 30 + idx * 60;
                const childY = y + 70;
                
                // 绘制边
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', x);
                line.setAttribute('y1', y + 20);
                line.setAttribute('x2', childX);
                line.setAttribute('y2', childY - 20);
                line.setAttribute('stroke', '#764ba2');
                line.setAttribute('stroke-width', '2');
                svg.appendChild(line);
                
                // 字符标签
                const charText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                charText.setAttribute('x', (x + childX) / 2 - 5);
                charText.setAttribute('y', (y + childY) / 2 - 5);
                charText.setAttribute('font-size', '12');
                charText.setAttribute('fill', '#f5576c');
                charText.setAttribute('font-weight', 'bold');
                charText.textContent = char;
                svg.appendChild(charText);
                
                queue.push({node: childNode, x: childX, y: childY, depth: depth + 1});
            });
        }
    }
    
    bfsLayout();
    
    // 重新绘制节点（在边之后）
    nodeId = 0;
    function drawNodes(node) {
        const pos = positions[nodeId++];
        if (!pos) return;
        
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', pos.x);
        circle.setAttribute('cy', pos.y);
        circle.setAttribute('r', node.isEnd ? 22 : 18);
        circle.setAttribute('fill', node.isEnd ? '#f5576c' : 'white');
        circle.setAttribute('stroke', '#667eea');
        circle.setAttribute('stroke-width', '3');
        g.appendChild(circle);
        
        if (nodeId === 1) {
            const rootText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            rootText.setAttribute('x', pos.x);
            rootText.setAttribute('y', pos.y + 5);
            rootText.setAttribute('text-anchor', 'middle');
            rootText.setAttribute('font-size', '14');
            rootText.setAttribute('font-weight', 'bold');
            rootText.setAttribute('fill', '#495057');
            rootText.textContent = 'root';
            g.appendChild(rootText);
        }
        
        svg.appendChild(g);
        
        Object.values(node.children).forEach(child => drawNodes(child));
    }
    
    drawNodes(trie.root);
}

function trieInsert() {
    const word = document.getElementById('trie-word').value.toLowerCase().trim();
    const status = document.getElementById('trie-status');
    
    if (!word) {
        status.innerHTML = '❌ 请输入单词';
        return;
    }
    
    if (!/^[a-z]+$/.test(word)) {
        status.innerHTML = '❌ 只能包含小写字母';
        return;
    }
    
    trie.insert(word);
    if (!trieWords.includes(word)) trieWords.push(word);
    renderTrie();
    status.innerHTML = `✅ 插入成功！"${word}" 已添加到字典树`;
}

function trieSearch() {
    const word = document.getElementById('trie-word').value.toLowerCase().trim();
    const status = document.getElementById('trie-status');
    
    if (!word) {
        status.innerHTML = '❌ 请输入单词';
        return;
    }
    
    const found = trie.search(word);
    status.innerHTML = found 
        ? `✅ 找到了！"${word}" 存在于字典树中` 
        : `❌ 未找到！"${word}" 不存在于字典树中`;
}

function resetTrie() {
    initTrie();
    document.getElementById('trie-status').innerHTML = '🔄 字典树已重置';
}
// ==================== Trie 练习题 ====================
const trieQuizzes = [
    {
        q: 'Trie 树最适合处理什么类型的问题？',
        options: ['数值计算', '字符串前缀匹配', '图的遍历', '排序'],
        answer: 1,
        explanation: '<strong>解析：</strong>Trie（字典树）是专门处理字符串的数据结构。其核心优势是：1) 前缀匹配高效 O(m)；2) 公共前缀共享节省空间；3) 天然按字典序排列。因此特别适合自动补全、拼写检查、词频统计等场景。'
    },
    {
        q: '在 Trie 中插入一个长度为 m 的单词，时间复杂度是？',
        options: ['O(1)', 'O(log n)', 'O(m)', 'O(m log n)'],
        answer: 2,
        explanation: '<strong>解析：</strong>Trie 的插入操作需要从根节点开始，逐字符向下遍历或创建节点。每个字符的处理是 O(1)，总共 m 个字符，因此时间复杂度是 O(m)，与 Trie 中已有多少单词无关。'
    },
    {
        q: '实现搜索引擎的"搜索建议"功能，最适合用？',
        options: ['哈希表', '平衡二叉树', 'Trie 树', '堆'],
        answer: 2,
        explanation: '<strong>解析：</strong>搜索建议需要：1) 根据输入前缀快速找到所有匹配的候选词；2) 按频率或相关性排序。Trie 树可以高效地找到所有以某前缀开头的单词（DFS 遍历对应子树），是最适合的选择。Google、百度的自动补全都用 Trie 或其变体。'
    },
    {
        q: '以下哪个不是 Trie 树的变体或优化？',
        options: ['压缩 Trie', '后缀树', '红黑树', '双数组 Trie'],
        answer: 2,
        explanation: '<strong>解析：</strong>红黑树是平衡二叉搜索树，与 Trie 无关。压缩 Trie（Radix Tree）合并只有一个子节点的路径减少空间；后缀树用于字符串匹配问题；双数组 Trie 用两个数组高效表示 Trie 结构，都是 Trie 的变体或优化。'
    },
    {
        q: 'Trie 树的空间复杂度主要取决于？',
        options: ['单词数量', '单词平均长度', '字符集大小和总字符数', '树的高度'],
        answer: 2,
        explanation: '<strong>解析：</strong>Trie 的空间消耗主要来自：1) 每个节点的子节点指针数量（取决于字符集大小，如 26 个小写字母最多 26 个指针）；2) 所有单词的总字符数（决定节点总数）。最坏情况下空间复杂度为 O(字符集大小 × 总字符数)。'
    }
];

let trieQuizIndex = 0;

function showTrieQuiz() {
    const quiz = trieQuizzes[trieQuizIndex];
    const container = document.getElementById('trie-quiz');
    container.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-question">问题 ${trieQuizIndex + 1}/${trieQuizzes.length}: ${quiz.q}</div>
            <div class="quiz-options">
                ${quiz.options.map((opt, i) => 
                    `<div class="quiz-option" onclick="checkTrieAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`
                ).join('')}
            </div>
        </div>
    `;
    document.getElementById('trie-explanation').classList.remove('show');
}

function checkTrieAnswer(selected) {
    const quiz = trieQuizzes[trieQuizIndex];
    const options = document.querySelectorAll('#trie-quiz .quiz-option');
    
    options.forEach((opt, i) => {
        opt.style.pointerEvents = 'none';
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
    
    progressData.trie.total++;
    if (selected === quiz.answer) {
        progressData.trie.correct++;
    }
    updateProgress();
    
    const explanationPanel = document.getElementById('trie-explanation');
    explanationPanel.innerHTML = `
        <h4>${selected === quiz.answer ? '✅ 回答正确！' : '❌ 回答错误'}</h4>
        <p>${quiz.explanation}</p>
        <button onclick="nextTrieQuiz()" style="margin-top:10px;padding:8px 20px;background:#667eea;color:white;border:none;border-radius:6px;cursor:pointer;">下一题</button>
    `;
    explanationPanel.classList.add('show');
}

function nextTrieQuiz() {
    trieQuizIndex = (trieQuizIndex + 1) % trieQuizzes.length;
    showTrieQuiz();
}

// ==================== 线段树 ====================
class SegmentTree {
    constructor(nums) {
        this.n = nums.length;
        this.nums = nums;
        this.tree = Array(4 * this.n).fill(0);
        this.build(0, 0, this.n - 1);
    }

    build(node, start, end) {
        if (start === end) {
            this.tree[node] = this.nums[start];
        } else {
            const mid = Math.floor((start + end) / 2);
            const left = 2 * node + 1;
            const right = 2 * node + 2;
            this.build(left, start, mid);
            this.build(right, mid + 1, end);
            this.tree[node] = this.tree[left] + this.tree[right];
        }
    }

    queryRange(l, r) {
        return this.queryHelper(0, 0, this.n - 1, l, r);
    }

    queryHelper(node, start, end, l, r) {
        if (r < start || l > end) return 0;
        if (l <= start && end <= r) return this.tree[node];
        const mid = Math.floor((start + end) / 2);
        const left = 2 * node + 1;
        const right = 2 * node + 2;
        return this.queryHelper(left, start, mid, l, r) +
               this.queryHelper(right, mid + 1, end, l, r);
    }
}

let segmentTree = null;
let segmentNums = [];

function initSegment() {
    const input = document.getElementById('segment-array').value;
    segmentNums = input.split(',').map(x => parseInt(x.trim())).filter(x => !isNaN(x));
    
    if (segmentNums.length === 0) {
        segmentNums = [1, 3, 5, 7, 9, 11];
    }
    
    segmentTree = new SegmentTree(segmentNums);
    renderSegmentTree();
    showSegmentQuiz();
}

function renderSegmentTree() {
    const svg = document.getElementById('segment-visual');
    svg.innerHTML = '';
    
    if (!segmentTree) return;
    
    const positions = {};
    let nodeId = 0;
    
    // 计算节点位置
    function calcPositions(node, start, end, x, y, level) {
        const id = nodeId++;
        positions[id] = {x, y, node, start, end, val: segmentTree.tree[node]};
        
        if (start === end) return;
        
        const mid = Math.floor((start + end) / 2);
        const left = 2 * node + 1;
        const right = 2 * node + 2;
        const offset = 100 / Math.pow(2, level);
        
        calcPositions(left, start, mid, x - offset, y + 60, level + 1);
        calcPositions(right, mid + 1, end, x + offset, y + 60, level + 1);
    }
    
    calcPositions(0, 0, segmentNums.length - 1, 350, 40, 0);
    
    // 绘制边
    for (let id = 0; id < nodeId; id++) {
        const pos = positions[id];
        if (!pos) continue;
        
        const leftChild = 2 * pos.node + 1;
        const rightChild = 2 * pos.node + 2;
        
        for (const childId of Object.keys(positions)) {
            const childPos = positions[childId];
            if (childPos.node === leftChild || childPos.node === rightChild) {
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', pos.x);
                line.setAttribute('y1', pos.y + 25);
                line.setAttribute('x2', childPos.x);
                line.setAttribute('y2', childPos.y - 25);
                line.setAttribute('stroke', '#764ba2');
                line.setAttribute('stroke-width', '2');
                svg.appendChild(line);
            }
        }
    }
    
    // 绘制节点
    for (let id = 0; id < nodeId; id++) {
        const pos = positions[id];
        if (!pos) continue;
        
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', pos.x);
        circle.setAttribute('cy', pos.y);
        circle.setAttribute('r', 25);
        circle.setAttribute('fill', 'white');
        circle.setAttribute('stroke', '#667eea');
        circle.setAttribute('stroke-width', '3');
        g.appendChild(circle);
        
        const valText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        valText.setAttribute('x', pos.x);
        valText.setAttribute('y', pos.y + 5);
        valText.setAttribute('text-anchor', 'middle');
        valText.setAttribute('font-size', '14');
        valText.setAttribute('font-weight', 'bold');
        valText.setAttribute('fill', '#495057');
        valText.textContent = pos.val;
        g.appendChild(valText);
        
        const rangeText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        rangeText.setAttribute('x', pos.x);
        rangeText.setAttribute('y', pos.y + 40);
        rangeText.setAttribute('text-anchor', 'middle');
        rangeText.setAttribute('font-size', '11');
        rangeText.setAttribute('fill', '#764ba2');
        rangeText.textContent = `[${pos.start},${pos.end}]`;
        g.appendChild(rangeText);
        
        svg.appendChild(g);
    }
}

function segmentQuery() {
    const l = parseInt(document.getElementById('segment-l').value);
    const r = parseInt(document.getElementById('segment-r').value);
    const status = document.getElementById('segment-status');
    
    if (isNaN(l) || isNaN(r) || l < 0 || r >= segmentNums.length || l > r) {
        status.innerHTML = `❌ 请输入有效的区间范围 [0, ${segmentNums.length - 1}]`;
        return;
    }
    
    const sum = segmentTree.queryRange(l, r);
    status.innerHTML = `✅ 区间 [${l}, ${r}] 的和为 <strong>${sum}</strong> (时间复杂度：O(log n))`;
}

function showSegmentQuiz() {
    const quiz = segmentQuizzes[0];
    const container = document.getElementById('segment-quiz');
    container.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-question">问题 1/${segmentQuizzes.length}: ${quiz.q}</div>
            <div class="quiz-options">
                ${quiz.options.map((opt, i) => 
                    `<div class="quiz-option" onclick="checkSegmentAnswer(${i})">${String.fromCharCode(65+i)}. ${opt}</div>`
                ).join('')}
            </div>
        </div>
    `;
    document.getElementById('segment-explanation').classList.remove('show');
}

const segmentQuizzes = [
    {
        q: '线段树建树的时间复杂度是？',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answer: 2,
        explanation: '<strong>解析：</strong>线段树建树需要遍历所有 n 个叶子节点，并自底向上计算每个内部节点的值。总节点数是 2n-1（满二叉树），每个节点访问一次，因此时间复杂度是 O(n)。'
    },
    {
        q: '线段树不适合处理以下哪种操作？',
        options: ['单点更新', '区间求和', '区间最值', '任意位置插入'],
        answer: 3,
        explanation: '<strong>解析：</strong>线段树适用于固定数组的区间查询和单点更新。插入操作会改变数组长度和索引，导致整棵树需要重构，效率低下。如果需要频繁插入，应考虑其他数据结构如平衡树或分块。'
    },
    {
        q: '区间 [l, r] 查询时，线段树的时间复杂度是？',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answer: 1,
        explanation: '<strong>解析：</strong>线段树查询时，每层最多访问 4 个节点（左右边界各 2 个），树高为 log n，因此总时间复杂度 O(log n)。这比直接遍历区间 O(n) 快得多，尤其适合频繁查询的场景。'
    },
    {
        q: '线段树的叶子节点代表什么？',
        options: ['区间和', '单个元素', '空区间', '整个数组'],
        answer: 1,
        explanation: '<strong>解析：</strong>线段树的每个叶子节点对应原数组的一个元素，存储该元素的值。非叶子节点代表一个区间，存储该区间的某种聚合信息（如和、最值等）。'
    },
    {
        q: '有 N 个元素的数组构建的线段树，最多有多少个节点？',
        options: ['N', '2N', '4N', 'N²'],
        answer: 2,
        explanation: '<strong>解析：</strong>线段树是一棵满二叉树。对于 N 个元素，树高约为 log₂N + 1。为了便于实现，通常开 4N 的空间（实际约 2N-1 个节点就够，但 4N 更安全且代码简洁）。'
    }
];

let segmentQuizIndex = 0;

function checkSegmentAnswer(selected) {
    const quiz = segmentQuizzes[segmentQuizIndex];
    const options = document.querySelectorAll('#segment-quiz .quiz-option');
    
    options.forEach((opt, i) => {
        opt.style.pointerEvents = 'none';
        if (i === quiz.answer) opt.classList.add('correct');
        if (i === selected && i !== quiz.answer) opt.classList.add('incorrect');
    });
    
    progressData.segment.total++;
    if (selected === quiz.answer) {
        progressData.segment.correct++;
    }
    updateProgress();
    
    const explanationPanel = document.getElementById('segment-explanation');
    explanationPanel.innerHTML = `
        <h4>${selected === quiz.answer ? '✅ 回答正确！' : '❌ 回答错误'}</h4>
        <p>${quiz.explanation}</p>
        <button onclick="nextSegmentQuiz()" style="margin-top:10px;padding:8px 20px;background:#667eea;color:white;border:none;border-radius:6px;cursor:pointer;">下一题</button>
    `;
    explanationPanel.classList.add('show');
}

function nextSegmentQuiz() {
    segmentQuizIndex = (segmentQuizIndex + 1) % segmentQuizzes.length;
    showSegmentQuiz();
}

// ==================== 面试真题题库 ====================
const interviewQuestions = [
    {
        id: 1,
        title: '反转链表 II',
        difficulty: 'medium',
        topic: 'linkedlist',
        description: '给你单链表的头指针 head 和两个整数 left 和 right，其中 left <= right。请你反转从位置 left 到位置 right 的链表节点，返回反转后的链表。',
        solution: `/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\nvar reverseBetween = function(head, left, right) {\n    const dummy = new ListNode(0);\n    dummy.next = head;\n    \n    // 找到 left 的前一个节点\n    let prev = dummy;\n    for (let i = 0; i < left - 1; i++) {\n        prev = prev.next;\n    }\n    \n    // 反转 [left, right]\n    let curr = prev.next;\n    for (let i = 0; i < right - left; i++) {\n        const next = curr.next;\n        curr.next = next.next;\n        next.next = prev.next;\n        prev.next = next;\n    }\n    \n    return dummy.next;\n};`,
        keyPoint: '穿针引线法：记录关键节点位置，逐步调整指针指向'
    },
    {
        id: 2,
        title: '最长公共子序列',
        difficulty: 'medium',
        topic: 'dp',
        description: '给定两个字符串 text1 和 text2，返回这两个字符串的最长公共子序列的长度。如果不存在公共子序列，返回 0。',
        solution: `var longestCommonSubsequence = function(text1, text2) {\n    const m = text1.length, n = text2.length;\n    const dp = Array(m + 1).fill(null)\n                  .map(() => Array(n + 1).fill(0));\n    \n    for (let i = 1; i <= m; i++) {\n        for (let j = 1; j <= n; j++) {\n            if (text1[i - 1] === text2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            } else {\n                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    \n    return dp[m][n];\n};`,
        keyPoint: '经典二维 DP：字符相等则 dp[i][j] = dp[i-1][j-1] + 1，否则取 max(dp[i-1][j], dp[i][j-1])'
    },
    {
        id: 3,
        title: '课程表',
        difficulty: 'medium',
        topic: 'graph',
        description: '你这个学期必须选修 numCourses 门课程，记为 0 到 numCourses - 1。在选修某些课程之前需要一些先修课程。判断是否可能完成所有课程的学习。',
        solution: `var canFinish = function(numCourses, prerequisites) {\n    const graph = Array.from({length: numCourses}, () => []);\n    const inDegree = Array(numCourses).fill(0);\n    \n    for (const [course, prereq] of prerequisites) {\n        graph[prereq].push(course);\n        inDegree[course]++;\n    }\n    \n    const queue = [];\n    for (let i = 0; i < numCourses; i++) {\n        if (inDegree[i] === 0) queue.push(i);\n    }\n    \n    let completed = 0;\n    while (queue.length > 0) {\n        const course = queue.shift();\n        completed++;\n        \n        for (const next of graph[course]) {\n            inDegree[next]--;\n            if (inDegree[next] === 0) {\n                queue.push(next);\n            }\n        }\n    }\n    \n    return completed === numCourses;\n};`,
        keyPoint: '拓扑排序应用：能完成所有课程 = 图中无环 = Kahn 算法处理后所有节点都被访问'
    },
    {
        id: 4,
        title: '实现 Trie (前缀树)',
        difficulty: 'medium',
        topic: 'trie',
        description: 'Trie（发音类似 "try"）或者说 前缀树 是一种树形数据结构，用于高效地存储和检索字符串数据集中的键。请你实现 Trie 类。',
        solution: `var Trie = function() {\n    this.root = {};\n};\n\nTrie.prototype.insert = function(word) {\n    let node = this.root;\n    for (const char of word) {\n        if (!node[char]) node[char] = {};\n        node = node[char];\n    }\n    node.isEnd = true;\n};\n\nTrie.prototype.search = function(word) {\n    let node = this.root;\n    for (const char of word) {\n        if (!node[char]) return false;\n        node = node[char];\n    }\n    return !!node.isEnd;\n};\n\nTrie.prototype.startsWith = function(prefix) {\n    let node = this.root;\n    for (const char of prefix) {\n        if (!node[char]) return false;\n        node = node[char];\n    }\n    return true;\n};`,
        keyPoint: '用嵌套对象表示 Trie：每个节点是一个对象，子节点作为属性存储，isEnd 标记单词结束'
    },
    {
        id: 5,
        title: '区域和检索 - 数组不可变',
        difficulty: 'easy',
        topic: 'segment',
        description: '给定一个整数数组 nums，处理以下类型的多个查询：计算索引 left 和 right 之间的元素和。',
        solution: `var NumArray = function(nums) {\n    this.nums = nums;\n};\n\nNumArray.prototype.sumRange = function(left, right) {\n    let sum = 0;\n    for (let i = left; i <= right; i++) {\n        sum += this.nums[i];\n    }\n    return sum;\n};\n\n// 进阶：用前缀和优化\nvar NumArrayOptimized = function(nums) {\n    this.prefixSum = [0];\n    for (const num of nums) {\n        this.prefixSum.push(this.prefixSum[this.prefixSum.length - 1] + num);\n    }\n};\n\nNumArrayOptimized.prototype.sumRange = function(left, right) {\n    return this.prefixSum[right + 1] - this.prefixSum[left];\n};`,
        keyPoint: '前缀和技巧：preSum[i] 表示前 i 个元素和，区间和 = preSum[right+1] - preSum[left]'
    }
];

function loadQuestions() {
    filterQuestions();
}

function filterQuestions() {
    const difficulty = document.getElementById('difficulty-filter').value;
    const topic = document.getElementById('topic-filter').value;
    const container = document.getElementById('question-list');
    
    let filtered = interviewQuestions;
    if (difficulty !== 'all') {
        filtered = filtered.filter(q => q.difficulty === difficulty);
    }
    if (topic !== 'all') {
        filtered = filtered.filter(q => q.topic === topic);
    }
    
    container.innerHTML = filtered.map(q => `
        <div class="question-card ${q.difficulty}" onclick="showQuestionDetail(${q.id})">
            <h4>${q.title}</h4>
            <p style="color:#6c757d;font-size:0.9em;margin:10px 0;">${q.description.substring(0, 100)}...</p>
            <div class="question-meta">
                <span class="badge ${q.difficulty}">${q.difficulty === 'easy' ? '简单' : q.difficulty === 'medium' ? '中等' : '困难'}</span>
                <span class="badge topic">${getTopicName(q.topic)}</span>
            </div>
        </div>
    `).join('');
}

function getTopicName(topic) {
    const names = {
        'linkedlist': '链表',
        'dp': '动态规划',
        'graph': '图论',
        'trie': '字典树',
        'segment': '线段树'
    };
    return names[topic] || topic;
}

function showQuestionDetail(id) {
    const question = interviewQuestions.find(q => q.id === id);
    if (!question) return;
    
    const content = document.getElementById('question-content');
    content.innerHTML = `
        <h2>${question.title}</h2>
        <div class="question-meta" style="margin:15px 0;">
            <span class="badge ${question.difficulty}">${question.difficulty === 'easy' ? '简单' : question.difficulty === 'medium' ? '中等' : '困难'}</span>
            <span class="badge topic">${getTopicName(question.topic)}</span>
        </div>
        <div style="background:#f8f9fa;padding:20px;border-radius:10px;margin:20px 0;">
            <h4>题目描述</h4>
            <p style="line-height:1.8;margin-top:10px;">${question.description}</p>
        </div>
        <div style="background:#fff9e6;padding:20px;border-left:4px solid #ffc107;border-radius:8px;margin:20px 0;">
            <h4 style="color:#856404;">💡 关键思路</h4>
            <p style="color:#856404;line-height:1.8;margin-top:10px;">${question.keyPoint}</p>
        </div>
        <div style="background:#2d2d2d;color:#f8f8f2;padding:20px;border-radius:10px;margin:20px 0;">
            <h4 style="color:#667eea;">参考代码</h4>
            <pre style="font-family:'Courier New',monospace;font-size:0.85em;line-height:1.6;overflow-x:auto;margin-top:15px;">${question.solution}</pre>
        </div>
    `;
    
    document.getElementById('question-detail').style.display = 'block';
}

function closeQuestionDetail() {
    document.getElementById('question-detail').style.display = 'none';
}

// 点击模态框外部关闭
window.onclick = function(event) {
    const modal = document.getElementById('question-detail');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// ==================== 初始化 ====================
window.onload = function() {
    initDLL();
};