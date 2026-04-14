:root {
    --bg-color: #fce4ec;
    --window-bg: #ffffff;
    --accent-pink: #f06292;
    --border-color: #f8bbd0;
    --text-color: #880e4f;
}

body {
    margin: 0;
    padding: 0;
    font-family: 'Courier New', Courier, monospace;
    background-color: var(--bg-color);
    color: var(--text-color);
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    overflow: hidden;
}

.screen {
    display: none;
    animation: fadeIn 0.5s ease-in-out;
}

.screen.active {
    display: block;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

.window {
    background: var(--window-bg);
    border: 3px solid var(--accent-pink);
    box-shadow: 5px 5px 0px var(--border-color);
    padding: 20px;
    text-align: center;
    min-width: 300px;
    max-width: 90%;
    position: relative;
}

.title-bar {
    background: var(--accent-pink);
    color: white;
    padding: 5px 10px;
    margin: -20px -20px 20px -20px;
    display: flex;
    justify-content: space-between;
}

input, textarea {
    width: 90%;
    padding: 10px;
    border: 2px solid var(--border-color);
    margin-bottom: 15px;
    outline: none;
    font-family: inherit;
}

button {
    background-color: white;
    border: 2px solid var(--accent-pink);
    padding: 10px 20px;
    cursor: pointer;
    font-weight: bold;
    color: var(--accent-pink);
    transition: 0.2s;
    margin: 5px;
}

button:hover {
    background-color: var(--accent-pink);
    color: white;
}

#letter-from {
    font-style: italic;
    margin-top: 20px;
    text-align: right;
    font-size: 0.9em;
    color: var(--accent-pink);
}

#action-area {
    position: relative;
    height: 150px;
    margin-top: 20px;
}

#yes-btn {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-120%, -50%);
    z-index: 100;
}

#no-btn {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(20%, -50%);
}

.no-clone {
    position: fixed;
    pointer-events: auto;
    animation: pop 0.3s ease-out;
}

@keyframes pop {
    0% { transform: scale(0); }
    100% { transform: scale(1); }
}
