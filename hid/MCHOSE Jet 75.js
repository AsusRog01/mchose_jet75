export function Name() { return "MCHOSE Jet 75"; }
export function VendorId() { return 0x41e4; }
export function ProductId() { return 0x211a; }
export function Publisher() { return "Lukkrn"; }
export function DefaultPosition() { return [10, 10]; }
export function DefaultScale() { return 5.0; }
export function DeviceType() { return "Keyboard"; }
export function LedNames() { return vKeyNames; }
export function LedPositions() { return vKeyPositions; }
export function Size() { return [16, 6]; }

export function ControllableParameters() {
    return [
        {"property":"isMappingMode", "label":"Mapping Mode (Zum Testen AN)", "type":"boolean", "default":"false"},
        {"property":"testLedIndex", "label":"Hardware LED Scanner", "min":"0", "max":"127", "type":"number", "default":"0"},
        {"property":"shutdownColor", "label":"Shutdown Color", "min":"0", "max":"360", "type":"color", "default":"000000"},
        {"property":"LightingMode", "label":"Lighting Mode", "type":"combobox", "values":["Canvas", "Forced"], "default":"Canvas"},
        {"property":"forcedColor", "label":"Forced Color", "min":"0", "max":"360", "type":"color", "default":"009bde"}
    ];
}

// 80 entries total — exact 1-to-1 match across vKeyNames, vKeys, and vKeyPositions
const vKeyNames = [
    // Row 0 (y = 0): Esc, F1..F12, Del (14 keys)
    "Esc", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", "Del",

    // Row 1 (y = 1): `, 1..0, -=, =+, Backspace, Home (15 keys)
    "`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-_", "=+", "Backspace", "Home",

    // Row 2 (y = 2): Tab..P, [, ], \, PgUp (15 keys)
    "Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\", "PgUp",

    // Row 3 (y = 3): CapsLock..L, ;, ', Enter, PgDn (14 keys)
    "CapsLock", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "Enter", "PgDn",

    // Row 4 (y = 4): Left Shift..M, ,, ., /, Right Shift, Up Arrow (13 keys)
    "Left Shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "Right Shift", "Up Arrow",

    // Row 5 (y = 5): Left Ctrl, Left Win, Left Alt, Space, Fn, Right Ctrl, Left Arrow, Down Arrow, Right Arrow (9 keys)
    "Left Ctrl", "Left Win", "Left Alt", "Space", "Fn", "Right Ctrl", "Left Arrow", "Down Arrow", "Right Arrow"
];

// Hardware LED IDs from full scanner pass
const vKeys = [
    // Row 0 (14)
    50, 65, 75, 55, 25, 15, 5, 35, 45, 69, 79, 59, 49, 9,

    // Row 1 (15)
    40, 30, 51, 41, 31, 52, 72, 32, 53, 73, 33, 3, 54, 44, 19,

    // Row 2 (15)
    70, 0, 71, 1, 21, 42, 2, 63, 43, 13, 23, 74, 64, 34, 14,

    // Row 3 (14)
    60, 10, 61, 11, 62, 12, 22, 47, 27, 48, 68, 78, 4, 24,

    // Row 4 (13)
    66, 20, 16, 6, 36, 26, 67, 57, 17, 7, 58, 28, 18,

    // Row 5 (9)
    46, 76, 56, 77, 37, 38, 8, 29, 39
];

// Physical 75% [x, y] layout coordinates on a [16, 6] grid
const vKeyPositions = [
    // Row 0 (y = 0)
    [0, 0], [1.5, 0], [2.5, 0], [3.5, 0], [4.5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10.5, 0], [11.5, 0], [12.5, 0], [13.5, 0], [15, 0],

    // Row 1 (y = 1)
    [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13.5, 1], [15, 1],

    // Row 2 (y = 2)
    [0, 2], [1.5, 2], [2.5, 2], [3.5, 2], [4.5, 2], [5.5, 2], [6.5, 2], [7.5, 2], [8.5, 2], [9.5, 2], [10.5, 2], [11.5, 2], [12.5, 2], [13.7, 2], [15, 2],

    // Row 3 (y = 3)
    [0, 3], [1.75, 3], [2.75, 3], [3.75, 3], [4.75, 3], [5.75, 3], [6.75, 3], [7.75, 3], [8.75, 3], [9.75, 3], [10.75, 3], [11.75, 3], [13.2, 3], [15, 3],

    // Row 4 (y = 4)
    [0, 4], [2.25, 4], [3.25, 4], [4.25, 4], [5.25, 4], [6.25, 4], [7.25, 4], [8.25, 4], [9.25, 4], [10.25, 4], [11.25, 4], [13, 4], [14.5, 4],

    // Row 5 (y = 5)
    [0, 5], [1.25, 5], [2.5, 5], [6.25, 5], [10.5, 5], [11.75, 5], [13.5, 5], [14.5, 5], [15.5, 5]
];

export function Initialize() {
    device.setName("MCHOSE Jet 75");
    device.setSize([16, 6]);
    device.setControllableLeds(vKeyNames, vKeyPositions);
    device.log("MCHOSE Jet 75 Initialized");
}

export function Validate(endpoint) {
    return endpoint.interface === 1;
}

function hexToRgb(hex) {
    let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    let colors = [];
    colors[0] = parseInt(result[1], 16);
    colors[1] = parseInt(result[2], 16);
    colors[2] = parseInt(result[3], 16);

    return colors;
}

export function Render() {
    sendColors(false);
}

export function Shutdown() {
    sendColors(true);
}

function sendColors(isShutdown) {
    let colorBuffer = new Array(392).fill(0);

    if (isMappingMode) {
        let hwIndex = Math.floor(testLedIndex) * 3;
        colorBuffer[hwIndex]     = 0xFF;
        colorBuffer[hwIndex + 1] = 0x00;
        colorBuffer[hwIndex + 2] = 0x00;
    } else {
        for (let i = 0; i < vKeys.length; i++) {
            let col = [0, 0, 0];

            if (isShutdown) {
                col = hexToRgb(shutdownColor);
            } else if (LightingMode === "Forced") {
                col = hexToRgb(forcedColor);
            } else {
                let x = vKeyPositions[i][0];
                let y = vKeyPositions[i][1];
                col = device.color(x, y);
            }

            let hwLedId = vKeys[i];
            let bufferIndex = hwLedId * 3;

            colorBuffer[bufferIndex]     = col[0];
            colorBuffer[bufferIndex + 1] = col[1];
            colorBuffer[bufferIndex + 2] = col[2];
        }
    }

    for (let i = 0; i < 7; i++) {
        let offset = i * 56;
        let chunk = colorBuffer.slice(offset, offset + 56);

        let packet = new Array(65).fill(0);
        packet[0] = 0x00;
        packet[1] = 0x55;
        packet[2] = 0xDD;
        packet[3] = 0x00;

        packet[5] = chunk.length;
        packet[6] = offset & 0xFF;
        packet[7] = (offset >> 8) & 0xFF;
        packet[8] = 0x00;

        for (let j = 0; j < chunk.length; j++) {
            packet[9 + j] = chunk[j];
        }

        let checksum = 0;
        for (let c = 5; c < 65; c++) {
            checksum += packet[c];
        }
        packet[4] = checksum & 0xFF;

        device.write(packet, 65);
        device.pause(2);
    }
}