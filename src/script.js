import '@awesome.me/webawesome/dist/styles/webawesome.css';
import '@awesome.me/webawesome/dist/components/button/button.js';
import '@awesome.me/webawesome/dist/components/color-picker/color-picker.js';
import '@awesome.me/webawesome/dist/components/slider/slider.js';
import '@awesome.me/webawesome/dist/components/switch/switch.js';
import '@awesome.me/webawesome/dist/components/tab-group/tab-group.js';
import '@awesome.me/webawesome/dist/components/divider/divider.js';
import '@awesome.me/webawesome/dist/components/dropdown/dropdown.js';
import '@awesome.me/webawesome/dist/components/select/select.js';

import palette0 from "./palette0.png"
import effectcolors from "./effectcolors.png"
import noise from './perlin.js'

let app;

const PALETTE_WIDTH = 32;
const PALETTE_HEIGHT = 16;
const PALETTE_PIXELS = PALETTE_WIDTH * PALETTE_HEIGHT;

const PALETTE_SKY_INDEX = 0;
const PALETTE_FOG_INDEX = 3;
const PALETTE_WATER_TOP_INDEX = 12;
const PALETTE_WATER_BOTTOM_INDEX = 15;
const PALETTE_WATER_CLOSE_INDEX = 18;
const PALETTE_WATER_FAR_INDEX = 21;
const PALETTE_WATER_HIGHLIGHT_INDEX = 24;

async function ImportedImageToBlob(image) {
    return fetch(image).then(function(res) {
        return res.blob();
    })
}

function InterpolateLinear(a, b, w) {
    return a + (b - a) * w;
}

function InterpolateLinear3(a, b, w) {
    return [
        InterpolateLinear(a[0], b[0], w),
        InterpolateLinear(a[1], b[1], w),
        InterpolateLinear(a[2], b[2], w)
    ]
}

class EffectColor {
    constructor() {
        this.data = new Uint8Array(2 * 4 * 3);
    }
}

class EffectColorGroup {
    constructor() {
        this.effectColors = [];
    }

    LoadFromBitmap(bitmap) {
        const imgData = new BitmapImageData(bitmap);

        let color = 0;

        while (color * 2 < imgData.imgData.width) {
            const effectColor = new EffectColor();
            
            for (let x = 0; x < 2; x++) {
                for (let y = 0; y < 4; y++) {
                    const imgIndex = (color * 2 + x + y * imgData.imgData.width) * 4;
                    const effectIndex = (x + y * 2) * 3;

                    effectColor.data[effectIndex] = imgData.imgData.data[imgIndex];
                    effectColor.data[effectIndex + 1] = imgData.imgData.data[imgIndex + 1];
                    effectColor.data[effectIndex + 2] = imgData.imgData.data[imgIndex + 2];
                }
            }

            this.effectColors[color] = effectColor;
            color++;
        }
    }
}

class Water {
    constructor() {
        this.height = 200;
        this.amplitude = 5;
        this.wavelength = 100;
        this.front = false;

        this.heightCache = [];
        this.backHeightCache = [];
        this.highlightCache = [];

        this.ChangeHeight(this.height);
    }

    ChangeHeight(height) {
        this.height = height;

        for (let i = 0; i < 1400; i++) {
            this.heightCache[i] = (Math.sin((i * Math.PI) / this.wavelength) / 2) * this.amplitude + this.height;
            this.backHeightCache[i] = (Math.sin(((i - 100) * Math.PI) / 200) / 2) * 4 + this.height + 20;
            this.highlightCache[i] = Math.max((Math.sin((i * Math.PI) / 200) - 0.4) / 0.6, 0);
        }
    }

    Sample(x, y) {
        const height = this.heightCache[x];
        const backHeight = this.backHeightCache[x];
        
        if (y < height) {
            return 1;
        } else if (y < backHeight) {
            const percentage = (y - height) / (backHeight - height);

            return 1 + Math.floor(percentage * 29);
        } else {
            return 0;
        }
    }

    SampleHighlight(x) {
        return this.highlightCache[x];
    }
}

class Grime {
    constructor() {
        this.width = 800;
        this.height = 1000;
        this.frequency = 0.015;
        this.intensity = 0.5;

        this.data = new Float32Array(this.width * this.height);

        for (let x = 0; x < this.width; x++) {
            for (let y = 0; y < this.height; y++) {
                const index = x + y * this.width;

                const xCoord = x * this.frequency;
                const yCoord = y * this.frequency;
                
                const noiseValue = (noise.noise.simplex2(
                    xCoord + noise.noise.simplex2(xCoord, yCoord),
                    yCoord + noise.noise.simplex2(xCoord, yCoord)
                )+ 1) / 2;

                const value = Math.max(Math.min(noiseValue * 1.2, 1) - 0.1, 0);

                this.data[index] = value;
            }
        }
    }

    // 0 - 1
    Sample(x, y) {
        const pixelX = Math.floor(x * this.width);
        const pixelY = Math.floor(y * this.height);

        const index = pixelX + pixelY * this.width;
        
        return this.data[index];
    }
}

class RoomTexture {
    constructor(canvas, palette) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.palette = palette;

        this.originalImgData = null;
        this.cachedImgData = null;
        this.rainMode = false;

        this.effectColorA = null;
        this.effectColorB = null;
        this.water = null;
        this.grime = null;
    }

    SetEffectColorA(effectColor) {
        this.effectColorA = effectColor;
    }

    SetEffectColorB(effectColor) {
        this.effectColorB = effectColor;
    }

    BakeRoomAndShow() {
        if (this.originalImgData == null) return;

        const width = this.canvas.width;
        const height = this.canvas.height;

        const source = this.originalImgData.data;
        const dest = this.cachedImgData.data;

        const palette = this.palette.data;

        const starting_row = this.rainMode ? 15 : 7;

        const indexOffset = this.rainMode ? (32 * 8) * 3 : 0;

        const palette_sky_i = indexOffset; 
        const palette_fog_i = 3 + indexOffset;
        const palette_shortcut_i = 30 + indexOffset;
        const palette_water_top_i = 12 + indexOffset;
        const palette_water_bottom_i = 15 + indexOffset;
        const palette_water_close_i = 18 + indexOffset;
        const palette_water_far_i = 21 + indexOffset;
        const palette_water_highlight_i = 24 + indexOffset;
        const palette_grime_i = PALETTE_WIDTH * 3 + indexOffset;

        const fog_intensity = (255 - palette[27 + indexOffset]) / 255;

        for (let x = 0; x < width; x++) {
            for (let y = 0; y < height; y++) {
                const pixel_i = (x + y * width) * 4;

                dest[pixel_i + 3] = 255;

                /*if (this.grime == null) continue;

                const grime = this.grime.Sample(x / width, y / width) * 255;

                dest[pixel_i] = grime;
                dest[pixel_i + 1] = grime;
                dest[pixel_i + 2] = grime;

                continue;*/

                const red = source[pixel_i];
                const green = source[pixel_i + 1];
                const blue = source[pixel_i + 2];

                const isSky = red == 255 && green == 255 && blue == 255;
                const waterSample = this.water != null ? this.water.Sample(x, height - y) : 0;
                const waterDepth = this.water != null ? waterSample - 1 + (this.water.front ? -4 : 0) : 0;

                const depth = (red - 1) % 30;

                // Water surface
                if (waterSample > 1 && (depth > waterDepth || isSky)) {
                    const weight = (waterSample - 1) / 29;

                    dest[pixel_i] = InterpolateLinear(palette[palette_water_close_i], palette[palette_water_far_i], weight);
                    dest[pixel_i + 1] = InterpolateLinear(palette[palette_water_close_i + 1], palette[palette_water_far_i + 1], weight);
                    dest[pixel_i + 2] = InterpolateLinear(palette[palette_water_close_i + 2], palette[palette_water_far_i + 2], weight);

                    const highlight = this.water.SampleHighlight(x);

                    const highlightIntensity = InterpolateLinear(0.5, 1 - fog_intensity, weight);
                    const highlightWeight = highlight * highlightIntensity;

                    dest[pixel_i] = InterpolateLinear(dest[pixel_i], palette[palette_water_highlight_i], highlightWeight);
                    dest[pixel_i + 1] = InterpolateLinear(dest[pixel_i + 1], palette[palette_water_highlight_i + 1], highlightWeight);
                    dest[pixel_i + 2] = InterpolateLinear(dest[pixel_i + 2], palette[palette_water_highlight_i + 2], highlightWeight);

                    continue;
                }

                if (waterSample == 1 && isSky) {
                    dest[pixel_i] = palette[palette_water_top_i];
                    dest[pixel_i + 1] = palette[palette_water_top_i + 1];
                    dest[pixel_i + 2] = palette[palette_water_top_i + 2];

                    continue;
                }

                if (isSky) {
                    dest[pixel_i] = palette[palette_sky_i];
                    dest[pixel_i + 1] = palette[palette_sky_i + 1];
                    dest[pixel_i + 2] = palette[palette_sky_i + 2];

                    continue;
                }

                if (waterSample == 1 && depth > waterDepth) {
                    const weight = depth / 29;
                    
                    dest[pixel_i] = InterpolateLinear(palette[palette_water_bottom_i], palette[palette_water_top_i], weight);
                    dest[pixel_i + 1] = InterpolateLinear(palette[palette_water_bottom_i + 1], palette[palette_water_top_i + 1], weight);
                    dest[pixel_i + 2] = InterpolateLinear(palette[palette_water_bottom_i + 2], palette[palette_water_top_i + 2], weight);

                    continue;
                }

                const shade = Math.floor((red - 1) / 30);
                const fog_weight = (depth / 29) * fog_intensity;

                let palette_i;

                if (green == 8) {
                    palette_i = palette_shortcut_i;
                } else {
                    const targetShade = this.rainMode && shade > 2 ? shade - 3 : shade;

                    palette_i = (depth + (starting_row - targetShade) * PALETTE_WIDTH) * 3;
                }

                let r = palette[palette_i];
                let g = palette[palette_i + 1];
                let b = palette[palette_i + 2];

                if (green == 1 || green == 2) {
                    const effectColor = green == 1 ? this.effectColorA : this.effectColorB;
                    const offset = (shade <= 2 ? 3 : 0) + (this.rainMode ? 12 : 0);

                    const effectR = InterpolateLinear(effectColor.data[0 + offset], effectColor.data[6 + offset], depth / 29);
                    const effectG = InterpolateLinear(effectColor.data[1 + offset], effectColor.data[7 + offset], depth / 29);
                    const effectB = InterpolateLinear(effectColor.data[2 + offset], effectColor.data[8 + offset], depth / 29);

                    r = InterpolateLinear(r, effectR, blue / 255);
                    g = InterpolateLinear(g, effectG, blue / 255);
                    b = InterpolateLinear(b, effectB, blue / 255);
                } else if (green == 3) {
                    r = InterpolateLinear(r, 255, blue / 255);
                    g = InterpolateLinear(g, 255, blue / 255);
                    b = InterpolateLinear(b, 255, blue / 255);
                } else if (green == 4 && this.grime != null) {
                    const grime = (this.grime.Sample(x / width, y / height) + depth / 8) % 1;

                    const grimeIntensity = 0.2 * this.grime.intensity;

                    const grimePaletteIndex = palette_grime_i + (Math.floor(grime * 32) * 3);

                    r = InterpolateLinear(r, palette[grimePaletteIndex], grimeIntensity);
                    g = InterpolateLinear(g, palette[grimePaletteIndex + 1], grimeIntensity);
                    b = InterpolateLinear(b, palette[grimePaletteIndex + 2], grimeIntensity);
                }

                dest[pixel_i] = InterpolateLinear(r, palette[palette_fog_i], fog_weight);
                dest[pixel_i + 1] = InterpolateLinear(g, palette[palette_fog_i + 1], fog_weight);
                dest[pixel_i + 2] = InterpolateLinear(b, palette[palette_fog_i + 2], fog_weight);
            }
        }

        this.ctx.putImageData(this.cachedImgData, 0, 0);
    }

    LoadFromBitmap(bitmap) {
        this.canvas.width = bitmap.width;
        this.canvas.height = bitmap.height;

        this.ctx.drawImage(bitmap, 0, 0);

        this.originalImgData = this.ctx.getImageData(0, 0, bitmap.width, bitmap.height);
        this.cachedImgData = this.ctx.createImageData(bitmap.width, bitmap.height);

        this.BakeRoomAndShow();
    }
}

class BitmapImageData {
    constructor(bitmap) {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = bitmap.width;
        canvas.height = bitmap.height;

        ctx.drawImage(bitmap, 0, 0);

        this.imgData = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
    }
}

class Palette {
    constructor() {
        this.data = new Uint8Array(PALETTE_WIDTH * PALETTE_HEIGHT * 3);
        this.changed = false;
    }

    LoadFromBitmap(bitmap) {
        const imgData = new BitmapImageData(bitmap);

        for (let i = 0; i < PALETTE_PIXELS; i++) {
            const paletteI = i * 3;
            const imgI = i * 4;

            this.data[paletteI] = imgData.imgData.data[imgI];
            this.data[paletteI + 1] = imgData.imgData.data[imgI + 1];
            this.data[paletteI + 2] = imgData.imgData.data[imgI + 2];
        }

        /*let string = "[";
        for (let i = 0; i < this.data.length; i++) {
            string = string + this.data[i] + ","
        }
        console.log(string);*/

        this.changed = true;
    }

    CopyFromPalette(palette) {
        for (let i = 0; i < this.data.length; i++) {
            this.data[i] = palette.data[i];
        }
    }

    ChangeColorAtIndex(index, rgb) {
        this.data[index] = rgb[0];
        this.data[index + 1] = rgb[1];
        this.data[index + 2] = rgb[2];

        this.changed = true;
    }

    GetColorAtIndex(index) {
        return [this.data[index], this.data[index + 1], this.data[index + 2]];
    }

    PredictRowIntoArray(offset, intoArray) {
        intoArray[0] = [this.data[offset], this.data[offset + 1], this.data[offset + 2]];
        intoArray[1] = [this.data[offset + 30], this.data[offset + 31], this.data[offset + 32]];
        intoArray[2] = [this.data[offset + 54], this.data[offset + 55], this.data[offset + 56]];
        intoArray[3] = [this.data[offset + 78], this.data[offset + 79], this.data[offset + 80]];
    }
}

class ColorUI {
    constructor(name, eventCallback) {
        this.colorUI = document.querySelector("#" + name + "_colorPicker");
        this.isMousedown = false;

        this.colorUI.addEventListener("input", eventCallback);

        this.colorUI.addEventListener("mousedown", () => {
            this.isMousedown = true;
        })

        this.colorUI.addEventListener("mouseup", () => {
            this.isMousedown = false;
        })

        this.colorUI.addEventListener("mouseenter", () => {
            app.hoveringColorUI = this;
        })

        this.colorUI.addEventListener("mouseleave", () => {
            app.hoveringColorUI = null;

            if (this.isMousedown) {
                app.OnColorUIDragging(this);
            }

            this.isMousedown = false;
        })
    }

    SetRGBValue(rgb) {
        this.colorUI.value = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
    }

    GetRGBValue() {
        return HexToRGB(this.colorUI.getFormattedValue("hex"));
    }
}

class ColorUIsRow {
    constructor(name, eventCallback, count = 4) {
        this.colorUIs = [];

        for (let i = 1; i <= count; i++) {
            this.colorUIs.push(new ColorUI(name + i, eventCallback));
        }
    }

    SetDisabled(bool) {
        for (const colorUI of this.colorUIs) {
            colorUI.colorUI.disabled = bool;
        }
    }

    SetRGBValues(rgbs) {
        for (let i = 0; i < this.colorUIs.length; i++) {
            this.colorUIs[i].SetRGBValue(rgbs[i]);
        }
    }

    GetRGBValues() {
        let result = [];

        for (const colorUI of this.colorUIs) {
            result.push(colorUI.GetRGBValue());
        }

        return result;
    }
}

class PaletteInputs {
    constructor() {
        this.skyColorUI = new ColorUI("sky", OnPaletteInputChanged);
        this.fogColorUI = new ColorUI("fog", OnPaletteInputChanged);

        this.upColorUIs = new ColorUIsRow("up", OnPaletteInputChanged);
        this.middleColorUIs = new ColorUIsRow("middle", OnPaletteInputChanged);
        this.downColorUIs = new ColorUIsRow("down", OnPaletteInputChanged);

        this.upLitColorUIs = new ColorUIsRow("upU", OnPaletteInputChanged);
        this.middleLitColorUIs = new ColorUIsRow("middleU", OnPaletteInputChanged);
        this.downLitColorUIs = new ColorUIsRow("downU", OnPaletteInputChanged);

        this.waterTopColorUI = new ColorUI("waterTop", OnPaletteInputChanged);
        this.waterBottomColorUI = new ColorUI("waterBottom", OnPaletteInputChanged);
        this.waterCloseColorUI = new ColorUI("waterClose", OnPaletteInputChanged);
        this.waterFarColorUI = new ColorUI("waterFar", OnPaletteInputChanged);
        this.waterHighlightColorUI = new ColorUI("waterHighlight", OnPaletteInputChanged);

        this.grimeColorUIs = new ColorUIsRow("grime", OnPaletteInputChanged, 7);
        
        this.fogIntensityUI = document.querySelector("#fogIntensity");

        this.fogIntensityUI.addEventListener("input", OnPaletteInputChanged);
    }

    ReadIntoData(paletteData) {
        paletteData.skyColor = this.skyColorUI.GetRGBValue();
        paletteData.fogColor = this.fogColorUI.GetRGBValue();

        paletteData.upColors = this.upColorUIs.GetRGBValues();
        paletteData.middleColors = this.middleColorUIs.GetRGBValues();
        paletteData.downColors = this.downColorUIs.GetRGBValues();

        paletteData.upLitColors = this.upLitColorUIs.GetRGBValues();
        paletteData.middleLitColors = this.middleLitColorUIs.GetRGBValues();
        paletteData.downLitColors = this.downLitColorUIs.GetRGBValues();

        paletteData.waterTopColor = this.waterTopColorUI.GetRGBValue();
        paletteData.waterBottomColor = this.waterBottomColorUI.GetRGBValue();
        paletteData.waterCloseColor = this.waterCloseColorUI.GetRGBValue();
        paletteData.waterFarColor = this.waterFarColorUI.GetRGBValue();
        paletteData.waterHighlightColor = this.waterHighlightColorUI.GetRGBValue();

        paletteData.grimeColors = this.grimeColorUIs.GetRGBValues();
        paletteData.fogIntensity = this.fogIntensityUI.value;
    }

    ReadFromData(paletteData) {
        this.fogColorUI.SetRGBValue(paletteData.fogColor);
        this.skyColorUI.SetRGBValue(paletteData.skyColor);

        this.upColorUIs.SetRGBValues(paletteData.upColors);
        this.middleColorUIs.SetRGBValues(paletteData.middleColors);
        this.downColorUIs.SetRGBValues(paletteData.downColors);

        this.upLitColorUIs.SetRGBValues(paletteData.upLitColors);
        this.middleLitColorUIs.SetRGBValues(paletteData.middleLitColors);
        this.downLitColorUIs.SetRGBValues(paletteData.downLitColors);

        this.waterTopColorUI.SetRGBValue(paletteData.waterTopColor);
        this.waterBottomColorUI.SetRGBValue(paletteData.waterBottomColor);
        this.waterCloseColorUI.SetRGBValue(paletteData.waterCloseColor);
        this.waterFarColorUI.SetRGBValue(paletteData.waterFarColor);
        this.waterHighlightColorUI.SetRGBValue(paletteData.waterHighlightColor);

        this.grimeColorUIs.SetRGBValues(paletteData.grimeColors);
        this.fogIntensityUI.value = paletteData.fogIntensity;
    }
}

function OnPaletteInputChanged(e) {
    app.paletteInputs.ReadIntoData(app.paletteData);

    app.UpdateColorPalette();
}

class PaletteInputData {
    constructor() {
        this.skyColor = null;
        this.fogColor = null;

        this.upColors = [];
        this.middleColors = [];
        this.downColors = [];

        this.upLitColors = [];
        this.middleLitColors = [];
        this.downLitColors = [];

        this.waterTopColor = null;
        this.waterBottomColor = null;
        this.waterCloseColor = null;
        this.waterFarColor = null;
        this.waterHiglightColor = null;

        this.grimeColors = [];
        this.fogIntensity = 0;
    }

    CopyFromData(paletteData) {
        this.skyColor = structuredClone(paletteData.skyColor);
        this.fogColor = structuredClone(paletteData.fogColor);

        this.upColors = structuredClone(paletteData.upColors);
        this.middleColors = structuredClone(paletteData.middleColors);
        this.downColors = structuredClone(paletteData.downColors);

        this.upLitColors = structuredClone(paletteData.upLitColors);
        this.middleLitColors = structuredClone(paletteData.middleLitColors);
        this.downLitColors = structuredClone(paletteData.downLitColors);

        this.waterTopColor = structuredClone(paletteData.waterTopColor);
        this.waterBottomColor = structuredClone(paletteData.waterBottomColor);
        this.waterCloseColor = structuredClone(paletteData.waterCloseColor);
        this.waterFarColor = structuredClone(paletteData.waterFarColor);
        this.waterHighlightColor = structuredClone(paletteData.waterHighlightColor);

        this.grimeColors = structuredClone(paletteData.grimeColors);
        this.fogIntensity = paletteData.fogIntensity;
    }

    PredictFromPalette(palette, rain) {
        const indexOffset = rain == true ? PALETTE_WIDTH * 8 * 3 : 0;

        const skyOffset = indexOffset;
        const fogOffset = 3 + indexOffset;
        const terrainOffset = PALETTE_WIDTH * 2 * 3 + indexOffset;

        this.skyColor = [palette.data[skyOffset], palette.data[skyOffset + 1], palette.data[skyOffset + 2]];
        this.fogColor = [palette.data[fogOffset], palette.data[fogOffset + 1], palette.data[fogOffset + 2]];

        palette.PredictRowIntoArray(terrainOffset, this.upLitColors);
        palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3, this.middleLitColors);
        palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3 * 2, this.downLitColors);

        palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3 * 3, this.upColors);
        palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3 * 4, this.middleColors);
        palette.PredictRowIntoArray(terrainOffset + PALETTE_WIDTH * 3 * 5, this.downColors);

        this.waterTopColor = palette.GetColorAtIndex(PALETTE_WATER_TOP_INDEX + indexOffset);
        this.waterBottomColor =  palette.GetColorAtIndex(PALETTE_WATER_BOTTOM_INDEX + indexOffset);
        this.waterFarColor =  palette.GetColorAtIndex(PALETTE_WATER_FAR_INDEX + indexOffset);
        this.waterCloseColor =  palette.GetColorAtIndex(PALETTE_WATER_CLOSE_INDEX + indexOffset);
        this.waterHighlightColor =  palette.GetColorAtIndex(PALETTE_WATER_HIGHLIGHT_INDEX + indexOffset);

        const grimeIndex = PALETTE_WIDTH * 3 + indexOffset;

        this.grimeColors = [
            palette.GetColorAtIndex(grimeIndex),
            palette.GetColorAtIndex(grimeIndex + 15),
            palette.GetColorAtIndex(grimeIndex + 30),
            palette.GetColorAtIndex(grimeIndex + 45),
            palette.GetColorAtIndex(grimeIndex + 63),
            palette.GetColorAtIndex(grimeIndex + 78),
            palette.GetColorAtIndex(grimeIndex + 93)
        ]

        this.fogIntensity = 255 - palette.data[27 + indexOffset];
    }
}

class PaletteSectionPainter {
    constructor(paletteData) {
        this.paletteData = paletteData;

        this.upPainter = new PaletteTerrainPainter(paletteData.upColors);
        this.middlePainter = new PaletteTerrainPainter(paletteData.middleColors);
        this.downPainter = new PaletteTerrainPainter(paletteData.downColors);

        this.upLitPainter = new PaletteTerrainPainter(paletteData.upLitColors);
        this.middleLitPainter = new PaletteTerrainPainter(paletteData.middleLitColors);
        this.downLitPainter = new PaletteTerrainPainter(paletteData.downLitColors);

        this.grimeRow = new RGBInterpolationMap();
        this.grimeRow.blendMode = false;
        
        for (let i = 0; i < paletteData.grimeColors.length; i++) {
            this.grimeRow.Add(paletteData.grimeColors[i], i / (paletteData.grimeColors.length - 1));
        }
    }

    Paint(palette, y, useLit) {
        if (useLit) {
            this.upLitPainter.Paint(palette, y + 2);
            this.middleLitPainter.Paint(palette, y + 3);
            this.downLitPainter.Paint(palette, y + 4);
        } else {
            this.upPainter.Paint(palette, y + 2);
            this.middlePainter.Paint(palette, y + 3);
            this.downPainter.Paint(palette, y + 4);
        }

        // unlit
        this.upPainter.Paint(palette, y + 5);
        this.middlePainter.Paint(palette, y + 6);
        this.downPainter.Paint(palette, y + 7);

        const offset = y * PALETTE_WIDTH * 3;

        palette.ChangeColorAtIndex(PALETTE_SKY_INDEX + offset, this.paletteData.skyColor);
        palette.ChangeColorAtIndex(PALETTE_FOG_INDEX + offset, this.paletteData.fogColor);

        palette.ChangeColorAtIndex(PALETTE_WATER_TOP_INDEX + offset, this.paletteData.waterTopColor);
        palette.ChangeColorAtIndex(PALETTE_WATER_BOTTOM_INDEX + offset, this.paletteData.waterBottomColor);
        palette.ChangeColorAtIndex(PALETTE_WATER_CLOSE_INDEX + offset, this.paletteData.waterCloseColor);
        palette.ChangeColorAtIndex(PALETTE_WATER_FAR_INDEX + offset, this.paletteData.waterFarColor);
        palette.ChangeColorAtIndex(PALETTE_WATER_HIGHLIGHT_INDEX + offset, this.paletteData.waterHighlightColor);

        const grimeOffset = PALETTE_WIDTH * 3 + offset;

        for (let i = 0; i < 32; i++) {
            palette.ChangeColorAtIndex(grimeOffset + i * 3, this.grimeRow.Get(i / 31));
        }

        const fogIntensity = 255 - this.paletteData.fogIntensity;

        palette.ChangeColorAtIndex(27 + offset, [fogIntensity, fogIntensity, fogIntensity]);
    }
}

class PaletteTexture {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.imgData = this.ctx.createImageData(PALETTE_WIDTH, PALETTE_HEIGHT);
    }

    LoadFromPalette(palette) {
        for (let i = 0; i < PALETTE_WIDTH * PALETTE_HEIGHT; i++) {
            const paletteI = i * 3;
            const pixelI = i * 4;

            this.imgData.data[pixelI] = palette.data[paletteI];
            this.imgData.data[pixelI + 1] = palette.data[paletteI + 1];
            this.imgData.data[pixelI + 2] = palette.data[paletteI + 2];
            this.imgData.data[pixelI + 3] = 255;
        }

        this.canvas.width = PALETTE_WIDTH;
        this.canvas.height = PALETTE_HEIGHT;
        this.ctx.putImageData(this.imgData, 0, 0);
    }
}

class SelectUI {
    constructor(options, defaultOption) {
        this.select = document.createElement("wa-select");
        this.select.size = "xs";
        this.select.classList.add("selectSmall");

        for (const option of options) {
            const optionUI = document.createElement("wa-option");
            optionUI.value = option.toLowerCase();
            optionUI.textContent = option;

            this.select.appendChild(optionUI);
        }

        this.select.value = defaultOption.toLowerCase();
    }

    AppendTo(parent) {
        parent.appendChild(this.select);
    }
}

class EffectPanelUI {
    constructor(configuration, FX) {
        this.div = document.createElement("div");

        const title = document.createElement("p");
        title.classList.add("sectionP");
        title.textContent = FX.name;

        this.div.appendChild(title);

        const subDiv = document.createElement("div");
        const text = document.createElement("p");
        const text2 = document.createElement("p");
        const selectLocal = new SelectUI(["All", "Terrain", "Unlit", "Lit"], FX.sectionLocal);
        const selectSection = new SelectUI(["Both", "Normal", "Rain"], FX.sectionSection);

        subDiv.classList.add("rowDiv");

        text.textContent = "Section";
        text.classList.add("configP");
        text2.textContent = "In";
        text2.classList.add("alignedP");

        selectLocal.select.addEventListener("input", () => {
            FX.SetValue("sectionLocal", selectLocal.select.value);
        })

        selectSection.select.addEventListener("input", () => {
            FX.SetValue("sectionSection", selectSection.select.value);
        })

        subDiv.appendChild(text);
        selectLocal.AppendTo(subDiv);
        subDiv.appendChild(text2);
        selectSection.AppendTo(subDiv);

        this.div.appendChild(subDiv);

        for (const id in configuration) {
            const config = configuration[id];

            const subDiv = document.createElement("div");
            const text = document.createElement("p");

            subDiv.classList.add("rowDiv");
            text.textContent = config.display;
            text.classList.add("configP");

            subDiv.appendChild(text);

            if (config.type == "slider") {
                const slider = document.createElement("wa-slider");
                slider.min = config.min || 0;
                slider.max = config.max || 1;
                slider.value = FX.GetValue(id);

                slider.addEventListener("input", (e) => {
                    FX.SetValue(id, slider.value);
                })

                subDiv.appendChild(slider);
            } else if (config.type == "color") {
                const color = document.createElement("wa-color-picker");
                color.size = "xs";
                color.value = FX.GetValue(id);

                color.addEventListener("input", () => {
                    FX.SetValue(id, color.getFormattedValue("hex"));
                })

                subDiv.appendChild(color);
            }

            this.div.appendChild(subDiv);
        }
    }

    Destroy() {
        this.div.remove();
    }
}

class Effect {
    constructor(FX, listUI) {
        this.FX = FX;
        this.listUI = listUI;

        this.effectItemUI = new EffectUI(listUI, this);
        this.effectPanelUI = new EffectPanelUI(FX.configuration, this.FX);
    }

    Destroy() {
        this.effectItemUI.Destroy();
        this.effectPanelUI.Destroy();
    }
}

class BaseFX {
    constructor() {
        this.name = "Effect";
        this.disabled = false;

        this.sectionLocal = "terrain";
        this.sectionSection = "both";
    }

    SetValue(key, value) {
        this[key] = value;
        app.UpdateColorPalette();
    }

    GetValue(key) {
        return this[key];
    }

    ShouldPaint(pixelIndex) {
        if (this.sectionSection == "normal" && pixelIndex >= 8 * 32) return false;
        if (this.sectionSection == "rain" && pixelIndex < 8 * 32) return false;

        const localI = pixelIndex % (8 * 32);

        if (localI > 1 && localI < 4) return false;
        if (localI > 8 && localI < 32) return false;
        if (localI > 64 && localI % 32 > 29) return false;

        if (this.sectionLocal == "terrain" && (localI < 2 * 32)) return false;
        if (this.sectionLocal == "unlit" && (localI < 5 * 32)) return false;
        if (this.sectionLocal == "lit" && (localI < 2 * 32 || localI >= 5 * 32)) return false;

        return true;
    }
}

class FX_Darken extends BaseFX {
    constructor() {
        super();
        this.name = "Darken";
        this.darkness = 20;

        this.configuration = {
            "darkness": {
                "display": "Darkness",
                "type": "slider",
                "min": 0,
                "max": 100
            }
        }
    }

    ApplyEffect(palette) {
        for (let i = 0; i < PALETTE_PIXELS; i++) {
            if (this.ShouldPaint(i)) {
                const index = i * 3;

                palette.data[index] = Math.max(palette.data[index] - this.darkness, 0);
                palette.data[index + 1] = Math.max(palette.data[index + 1] - this.darkness, 0);
                palette.data[index + 2] = Math.max(palette.data[index + 2] - this.darkness, 0);
            }
        }
    }
}

class FX_Brighten extends BaseFX {
    constructor() {
        super();
        this.name = "Brighten";
        this.brightness = 20;

        this.configuration = {
            "brightness": {
                "display": "Brightness",
                "type": "slider",
                "min": 0,
                "max": 100
            }
        }
    }

    ApplyEffect(palette) {
        for (let i = 0; i < PALETTE_PIXELS; i++) {
            if (this.ShouldPaint(i)) {
                const index = i * 3;

                palette.data[index] = Math.min(palette.data[index] + this.brightness, 255);
                palette.data[index + 1] = Math.min(palette.data[index + 1] + this.brightness, 255);
                palette.data[index + 2] = Math.min(palette.data[index + 2] + this.brightness, 255);
            }
        }
    }
}

class FX_Contrast extends BaseFX {
    constructor() {
        super();
        this.name = "Contrast";
        this.contrast = 0;

        this.configuration = {
            "contrast": {
                "display": "Contrast",
                "type": "slider",
                "min": -128,
                "max": 128,
            }
        }
    }

    ApplyEffect(palette) {
        const contrast = (this.contrast * Math.abs(this.contrast) + 1024) / 1024;

        for (let i = 0; i < PALETTE_PIXELS; i++) {
            if (this.ShouldPaint(i)) {
                const index = i * 3;

                palette.data[index] = Math.max(Math.min(contrast * (palette.data[index] - 128) + 128, 255), 0);
                palette.data[index + 1] = Math.max(Math.min(contrast * (palette.data[index + 1] - 128) + 128, 255), 0);
                palette.data[index + 2] = Math.max(Math.min(contrast * (palette.data[index + 2] - 128) + 128, 255), 0);
            }
        }
    }
}

class FX_Saturation extends BaseFX {
    constructor() {
        super();
        this.name = "Saturation";
        this.saturation = 0;

        this.configuration = {
            "saturation": {
                "display": "Saturation",
                "type": "slider",
                "min": -128,
                "max": 128,
            }
        }
    }

    ApplyEffect(palette) {
        const saturation = (this.saturation * Math.abs(this.saturation) + 512) / 512;

        for (let i = 0; i < PALETTE_PIXELS; i++) {
            if (this.ShouldPaint(i)) {
                const index = i * 3;

                const brightness = 0.2126 * palette.data[index] + 0.7152 * palette.data[index + 1] + 0.0722 * palette.data[index + 2];

                palette.data[index] = Math.max(Math.min(brightness + saturation * (palette.data[index] - brightness), 255), 0);
                palette.data[index + 1] = Math.max(Math.min(brightness + saturation * (palette.data[index + 1] - brightness), 255), 0);
                palette.data[index + 2] = Math.max(Math.min(brightness + saturation * (palette.data[index + 2] - brightness), 255), 0);
            }
        }
    }
}

class FX_ColorMix extends BaseFX {
    constructor() {
        super();
        this.name = "Color Mix";
        this.color = "#FFFFFF";
        this.mix = 0;

        this.configuration = {
            "color": {
                "display": "Color",
                "type": "color"
            },
            "mix": {
                "display": "Mix",
                "type": "slider",
                "min": 0,
                "max": 255,
            }
        }
    }

    ApplyEffect(palette) {
        const color = HexToRGB(this.color);
        const mix = this.mix / 255;

        for (let i = 0; i < PALETTE_PIXELS; i++) {
            if (this.ShouldPaint(i)) {
                const index = i * 3;

                palette.data[index] = InterpolateLinear(palette.data[index], color[0], mix);
                palette.data[index + 1] = InterpolateLinear(palette.data[index + 1], color[1], mix);
                palette.data[index + 2] = InterpolateLinear(palette.data[index + 2], color[2], mix);
            }
        }
    }
}

class EffectList {
    constructor(listUI) {
        this.listUI = listUI;

        this.effects = [];
    }

    AddEffect(name) {
        let FX;

        if (name == "darken") FX = new FX_Darken();
        else if (name == "contrast") FX = new FX_Contrast();
        else if (name == "brighten") FX = new FX_Brighten();
        else if (name == "saturation") FX = new FX_Saturation();
        else if (name == "colorMix") FX = new FX_ColorMix();

        const effect = new Effect(FX, this.listUI);

        this.effects.push(effect);

        return effect;
    }

    RemoveEffect(FX) {
        for (let i = 0; i < this.effects.length; i++) {
            if (this.effects[i].FX == FX) {
                this.effects[i].Destroy();
                this.effects.splice(i, 1);
                break;
            }
        }
    }

    SwitchEffectsByIndices(ia, ib) {
        const temp = this.effects[ia];

        this.effects[ia] = this.effects[ib];
        this.effects[ib] = temp;

        this.effects[ia].effectItemUI.div.after(this.effects[ib].effectItemUI.div)
    }

    MoveEffect(FX, isUp) {
        for (let i = 0; i < this.effects.length; i++) {
            if (this.effects[i].FX == FX) {
                if (isUp) {
                    if (i == 0) return;

                    this.SwitchEffectsByIndices(i - 1, i);
                } else {
                    if (i == this.effects.length - 1) return;

                    this.SwitchEffectsByIndices(i, i + 1);
                }

                break;
            }
        }
    }

    ApplyEffects(palette) {
        for (const effect of this.effects) {
            if (effect.FX.disabled != true) {
                effect.FX.ApplyEffect(palette);
            }
        }
    }
}

class EffectColorGroupUI {
    constructor(div, effectColorGroup, clickCallback) {
        this.div = div;

        for (let i = 0; i < effectColorGroup.effectColors.length; i++) {
            const effectColor = effectColorGroup.effectColors[i];

            const button = document.createElement("button");
            button.classList.add("colorBtn");
            button.textContent = i;

            const startHex = RGBToHex([effectColor.data[0], effectColor.data[1], effectColor.data[2]]);
            const endHex = RGBToHex([effectColor.data[3], effectColor.data[4], effectColor.data[5]]);

            button.style.background = `linear-gradient(to right, ${startHex}, ${endHex})`;
            button.style.backgroundRepeat = "no-repeat";

            button.addEventListener("click", () => {
                clickCallback(effectColor);
            });

            div.appendChild(button);
        }
    }
}

class EffectColorInputs {
    constructor(element, effectGroup, defaultIndex, changedCallback) {
        this.element = element;
        this.effectGroup = effectGroup;
        this.selectedIndex = defaultIndex;
        this.changedCallback = changedCallback;

        this.previous = element.querySelector('[name="previous"]');
        this.input = element.querySelector('[name="input"]');
        this.next = element.querySelector('[name="next"]');

        this.input.addEventListener("input", () => {
            const index = Number.isFinite(Number.parseInt(this.input.value)) ? Number.parseInt(this.input.value) : 0;
            const indexClamped = Math.max(Math.min(index, this.effectGroup.effectColors.length - 1), 0);

            this.selectedIndex = indexClamped;

            changedCallback(this.effectGroup.effectColors[indexClamped]);
        })

        this.next.addEventListener("click", () => {
            this.selectedIndex = (this.selectedIndex + 1) % this.effectGroup.effectColors.length
            this.input.value = this.selectedIndex;

            changedCallback(this.effectGroup.effectColors[this.selectedIndex]);
        })

        this.previous.addEventListener("click", () => {
            this.selectedIndex = (this.selectedIndex - 1)

            if (this.selectedIndex < 0) {
                this.selectedIndex = this.effectGroup.effectColors.length - 1;
            }

            this.input.value = this.selectedIndex;

            changedCallback(this.effectGroup.effectColors[this.selectedIndex]);
        })

        this.input.value = defaultIndex;
    }
}

class App {
    constructor() {
        this.roomCanvasUI = document.createElement("canvas");
        this.roomCanvasUI.classList.add("imgFit");

        canvasDiv.appendChild(this.roomCanvasUI);

        this.instructionsUI = document.querySelector("#instructions");
        this.paletteCanvasUI = document.querySelector("#paletteCanvas");
        this.effectsListUI = document.querySelector("#effectsList");
        this.effectsDropUI = document.querySelector("#effectsDropdown");
        this.litSwitchUI = document.querySelector("#litSwitch");
        this.paletteTabUI = document.querySelector("#paletteTab");
        this.copyToRainUI = document.querySelector("#copyToRainBtn");
        this.editEffectUI = document.querySelector("#editEffectDiv")
        this.effectsTabUI = document.querySelector("#effectsTab");
        this.waterSwitchUI = document.querySelector("#waterSwitch");
        this.waterFrontSwitchUI = document.querySelector("#waterFrontSwitch");
        this.waterHeightUI = document.querySelector("#waterHeight");
        this.grimeIntensityUI = document.querySelector("#grimeIntensity");

        this.paletteInputs = new PaletteInputs();
        this.normalPaletteData = new PaletteInputData();
        this.rainPaletteData = new PaletteInputData();
        this.paletteData = this.normalPaletteData;
        this.palette = new Palette();
        this.postProcessedPalette = new Palette();
        this.roomTexture = new RoomTexture(this.roomCanvasUI, this.postProcessedPalette);
        this.paletteTexture = new PaletteTexture(this.paletteCanvasUI);
        this.effects = new EffectList(this.effectsListUI);
        this.effectColorGroup = new EffectColorGroup();
        this.showingEffectPanel = null;
        this.viewingSection = null;
        this.water = new Water();
        this.grime = new Grime();

        this.draggingColorUI = null;
        this.draggingColorVisual = null;
        this.hoveringColorUI = null;
        
        this.effectColorAUI = new EffectColorInputs(document.querySelector("#effectColorA"), this.effectColorGroup, 0, (effectColor) => {
            this.roomTexture.effectColorA = effectColor;
            this.roomTexture.BakeRoomAndShow();
        });

        this.effectColorBUI = new EffectColorInputs(document.querySelector("#effectColorB"), this.effectColorGroup, 3, (effectColor) => {
            this.roomTexture.effectColorB = effectColor;
            this.roomTexture.BakeRoomAndShow();
        });

        this.waterSwitchUI.addEventListener("change", () => {
            if (this.waterSwitchUI.checked) {
                this.roomTexture.water = this.water;
            } else {
                this.roomTexture.water = null;
            }

            this.roomTexture.BakeRoomAndShow();
        })

        this.waterFrontSwitchUI.addEventListener("change", () => {
            this.water.front = this.waterFrontSwitchUI.checked;

            this.roomTexture.BakeRoomAndShow();
        })

        this.waterHeightUI.value = this.water.height;
        this.waterHeightUI.addEventListener("input", () => {
            this.water.ChangeHeight(this.waterHeightUI.value);

            this.roomTexture.BakeRoomAndShow();
        })

        this.grimeIntensityUI.value = this.grime.intensity * this.grimeIntensityUI.max;
        this.grimeIntensityUI.addEventListener("input", () => {
            this.grime.intensity = this.grimeIntensityUI.value / this.grimeIntensityUI.max;

            this.roomTexture.BakeRoomAndShow();
        });

        this.paletteCanvasUI.addEventListener("click", () => {
            const a = document.createElement("a");

            this.paletteCanvasUI.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                a.href = url;
                a.download = "palette.png";

                a.click();
            })

        });

        this.Load();
    }

    async Load() {
        //this.litSwitchUI.addEventListener("change", OnLitSwitchChanged);
        this.paletteTabUI.addEventListener("wa-tab-show", OnPaletteTabSwitched);
        this.copyToRainUI.addEventListener("click", OnCopyToRainClicked);
        this.effectsDropUI.addEventListener("wa-select", OnEffectSelected);

        document.addEventListener("mouseup", () => {
            if (this.draggingColorUI && this.hoveringColorUI) {
                this.hoveringColorUI.SetRGBValue(this.draggingColorUI.GetRGBValue());

                requestAnimationFrame(OnPaletteInputChanged);
            }

            if (this.draggingColorVisual) {
                this.draggingColorVisual.remove();
            }

            this.draggingColorUI = null;
        })

        document.addEventListener("mousemove", (e) => {
            if (this.draggingColorVisual) {
                this.draggingColorVisual.style.left = e.clientX + 4;
                this.draggingColorVisual.style.top = e.clientY + 4;
            }
        })

        mainDiv.addEventListener("dragover", function(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = "copy";
        });

        mainDiv.addEventListener("drop", OnFileDrop);

        this.paletteInputs.ReadIntoData(this.normalPaletteData);
        this.paletteInputs.ReadIntoData(this.rainPaletteData);

        const paletteInitBlob = await ImportedImageToBlob(palette0);
        const effectColorsBlob = await ImportedImageToBlob(effectcolors);

        const paletteInitBitmap = await createImageBitmap(paletteInitBlob);
        const effectColorsBitmap = await createImageBitmap(effectColorsBlob);

        this.LoadPaletteFromBitmap(paletteInitBitmap);
        this.effectColorGroup.LoadFromBitmap(effectColorsBitmap);

        this.roomTexture.SetEffectColorA(this.effectColorGroup.effectColors[0]);
        this.roomTexture.SetEffectColorB(this.effectColorGroup.effectColors[3]);
        this.roomTexture.grime = this.grime;

        //this.UpdateColorPalette();
        this.UpdateColorUIs();
        this.SwitchPaletteTab("normal");

        requestAnimationFrame(OnUpdate);
    }

    OnColorUIDragging(colorUI) {
        this.draggingColorUI = colorUI;

        const div = document.createElement("div");
        div.classList.add("draggingColor");
        div.style.background = colorUI.colorUI.value;

        mainDiv.appendChild(div);

        this.draggingColorVisual = div;
    }

    UpdateColorPalette() {
        const normalPainter = new PaletteSectionPainter(this.normalPaletteData);
        const rainPainter = new PaletteSectionPainter(this.rainPaletteData);

        normalPainter.Paint(this.palette, 0, true);
        rainPainter.Paint(this.palette, 8, true);

        this.postProcessedPalette.CopyFromPalette(this.palette);
        this.effects.ApplyEffects(this.postProcessedPalette);

        this.paletteTexture.LoadFromPalette(this.postProcessedPalette);
    }

    UpdateColorUIs() {
        //this.paletteInputs.upLitColorUIs.SetDisabled(!this.litSwitchUI.checked);
        //this.paletteInputs.middleLitColorUIs.SetDisabled(!this.litSwitchUI.checked);
        //this.paletteInputs.downLitColorUIs.SetDisabled(!this.litSwitchUI.checked);
    }

    SwitchPaletteTab(name) {
        if (name == "normal"){
            this.paletteData = this.normalPaletteData;
            this.roomTexture.rainMode = false;

            this.copyToRainUI.classList.remove("hidden");
            this.viewingSection = "normal";
        } else if (name == "rain") {
            this.paletteData = this.rainPaletteData;
            this.roomTexture.rainMode = true;

            this.copyToRainUI.classList.add("hidden");
            this.viewingSection = "rain";
        }

        this.paletteInputs.ReadFromData(this.paletteData);
        this.UpdateColorPalette();
        
    }

    LoadPaletteFromBitmap(imgBitmap) {
        this.palette.LoadFromBitmap(imgBitmap);

        this.normalPaletteData.PredictFromPalette(app.palette, false);
        this.rainPaletteData.PredictFromPalette(app.palette, true);
        this.SwitchPaletteTab(app.viewingSection);

        this.UpdateColorPalette();
    }

    SelectEffect(effect) {
        this.effectsTabUI.active = "editEffect";

        if (this.showingEffectPanel != null) {
            this.showingEffectPanel.div.remove();
        }

        this.editEffectUI.appendChild(effect.effectPanelUI.div);
        this.showingEffectPanel = effect.effectPanelUI;
    }

    Update() {
        if (this.palette.changed) {
            this.palette.changed = false;

            this.roomTexture.BakeRoomAndShow();
        }
    }
}

function OnEffectSelected(e) {
    const effect = app.effects.AddEffect(e.detail.item.value);
    //app.SelectEffect(effect);
    app.UpdateColorPalette();
}

function OnLitSwitchChanged(e) {
    app.UpdateColorUIs();
    app.UpdateColorPalette();
}

function OnPaletteTabSwitched(e) {
    app.SwitchPaletteTab(e.detail.name);
}

function OnCopyToRainClicked(e) {
    app.rainPaletteData.CopyFromData(app.normalPaletteData);
    app.UpdateColorPalette();
}

class GhostButtonUI {
    constructor(parent, text) {
        this.button = document.createElement("wa-button");
        this.button.size = "xs";
        this.button.appearance = "plain";
        this.button.textContent = text;

        parent.appendChild(this.button);
    }
}

class IconButtonUI extends GhostButtonUI {
    constructor(parent, iconName) {
        super(parent, "");

        this.icon = document.createElement("wa-icon");
        this.icon.name = iconName;
        this.button.appendChild(this.icon);
    }
}

class EffectUI {
    constructor(parent, effect) {
        this.parent = parent;

        this.div = document.createElement("div");
        this.div.classList.add("rowDiv");

        this.showBtn = new IconButtonUI(this.div, "eye");
        this.deleteBtn = new IconButtonUI(this.div,"trash");
        this.effectBtn = new GhostButtonUI(this.div, effect.FX.name);
        this.moveUpBtn = new IconButtonUI(this.div,"arrow-up");
        this.moveDownBtn = new IconButtonUI(this.div,"arrow-down");

        this.effectBtn.button.classList.add("effectItem");

        this.deleteBtn.button.addEventListener("click", () => {
            app.effects.RemoveEffect(effect.FX);
            app.UpdateColorPalette();
        })

        this.showBtn.button.addEventListener("click", () => {
            effect.FX.disabled = !effect.FX.disabled;
            this.showBtn.icon.name = effect.FX.disabled ? "eye-slash" : "eye";

            app.UpdateColorPalette();
        })

        this.effectBtn.button.addEventListener("click", () => {
            app.SelectEffect(effect)
        });

        this.moveUpBtn.button.addEventListener("click", () => {
            app.effects.MoveEffect(effect.FX, true);
            app.UpdateColorPalette();
        })

        this.moveDownBtn.button.addEventListener("click", () => {
            app.effects.MoveEffect(effect.FX, false);
            app.UpdateColorPalette();
        })

        parent.appendChild(this.div);
    }

    Destroy() {
        this.div.remove();
    }
}

class RGBInterpolationMap {
    constructor() {
        this.colors = [];
        this.blendMode = true;
        this.blendRadius = 0.4;
    }

    Add(rgb, position) {
        this.colors.push({
            "color": rgb,
            "position": position
        })

        this.colors.sort(function(a, b) {
            return a.position - b.position;
        })
    }

    Get(position) {
        let startI = 0;

        for (let i = 0; i < this.colors.length; i++) {
            if (position >= this.colors[i].position) {
                startI = i;
            } else {
                break;
            }
        }

        if (startI == this.colors.length - 1) {
            return this.colors[startI].color;
        }

        let endI = startI + 1;

        const startColor = this.colors[startI];
        const endColor = this.colors[endI];

        const range = endColor.position - startColor.position;

        let weight = (position - startColor.position) / range;

        if (this.blendMode) {
            const blendStart = 0.5 - this.blendRadius / 2;
            const blendEnd = weight < 0.5 + this.blendRadius / 2;

            if (weight > blendStart && blendEnd) {
                weight = (weight - blendStart) / this.blendRadius;
            } else if (weight < blendStart) {
                weight = 0;
            } else if (weight > blendEnd) {
                weight = 1;
            }
        }

        return InterpolateLinear3(startColor.color, endColor.color, weight);
    }
}

function HexToRGB(hex) {
    hex = hex.replace("#", "");

    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    
    return [r, g, b];
}

function RGBToHex(rgb) {
    return `#${rgb[0].toString(16).padStart(2, "0")}${rgb[1].toString(16).padStart(2, "0")}${rgb[2].toString(16).padStart(2, "0")}`
}

class PaletteTerrainPainter {
    constructor(rgbs) {
        this.map = new RGBInterpolationMap();

        this.map.Add(rgbs[0], 0);
        this.map.Add(rgbs[1], 0.44);
        this.map.Add(rgbs[2], 0.58);
        this.map.Add(rgbs[3], 4/5);
    }

    Paint(palette, y) {
        const startIndex = PALETTE_WIDTH * y * 3;

        for (let i = 0; i < 30; i++) {
            palette.ChangeColorAtIndex(startIndex + i * 3, this.map.Get(i / 29));
        }
        
    }
}

async function OnFileDrop(e) {
    e.preventDefault();

    for (const file of e.dataTransfer.files) {
        try {
            const imgBitmap = await createImageBitmap(file);

            if (imgBitmap.width == 32 && imgBitmap.height == 16) {
                app.LoadPaletteFromBitmap(imgBitmap);
            } else {
                app.roomTexture.LoadFromBitmap(imgBitmap);

                app.instructionsUI.style.display = "none";
            }
        } catch (error) {
            console.log(error);
        }
    }
}

function OnUpdate() {
    app.Update();

    requestAnimationFrame(OnUpdate);
}

app = new App();