/* Floating 3D tool and skill badges, built with Three.js r128. */
(function () {
    const canvas = document.getElementById("scene");
    if (!canvas) return;
    const coarsePointer = matchMedia("(pointer: coarse)").matches;

    if (!window.THREE) {
        console.error("Three.js did not load; the 3D background is unavailable.");
        return;
    }

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: !coarsePointer,
        });
    } catch (error) {
        console.error("Unable to initialize the 3D background.", error);
        canvas.remove();
        return;
    }

    if (!CanvasRenderingContext2D.prototype.roundRect) {
        CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
            r = Math.min(r, w / 2, h / 2);
            this.moveTo(x + r, y);
            this.arcTo(x + w, y, x + w, y + h, r);
            this.arcTo(x + w, y + h, x, y + h, r);
            this.arcTo(x, y + h, x, y, r);
            this.arcTo(x, y, x + w, y, r);
            this.closePath();
        };
    }

    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canParallax =
        !reduce &&
        !coarsePointer &&
        matchMedia("(hover: hover) and (pointer: fine)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 15.5;
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(5, 8, 10);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x00f5d4, 1.1, 24);
    fillLight.position.set(-5, 2, 8);
    scene.add(fillLight);

    const accentLight = new THREE.PointLight(0x862ed0, 0.65, 22);
    accentLight.position.set(5, -3, 7);
    scene.add(accentLight);

    const rig = new THREE.Group();
    const cloud = new THREE.Group();
    rig.add(cloud);
    scene.add(rig);

    const items = [
        { name: "Power BI", nameAr: "Power BI", mark: "bars", color: "#eabf20" },
        { name: "Excel", nameAr: "Excel", mark: "excel", color: "#21a366" },
        {
            name: "Google Sheets",
            nameAr: "Google Sheets",
            mark: "sheets",
            color: "#34a853",
        },
        { name: "Python", nameAr: "Python", mark: "python", color: "#3776ab" },
        { name: "SQL", nameAr: "SQL", mark: "database", color: "#4aa3df" },
        {
            name: "Apps Script",
            nameAr: "Apps Script",
            mark: "script",
            color: "#f4b400",
        },
        {
            name: "Pandas & NumPy",
            nameAr: "Pandas و NumPy",
            mark: "nodes",
            color: "#7299ff",
        },
        {
            name: "Scikit-learn",
            nameAr: "Scikit-learn",
            mark: "network",
            color: "#f7931e",
        },
        {
            name: "Git & GitHub",
            nameAr: "Git و GitHub",
            mark: "git",
            color: "#f0edf5",
        },
        {
            name: "Data Analysis",
            nameAr: "تحليل البيانات",
            mark: "search",
            color: "#00cdb5",
        },
        {
            name: "Problem Solving",
            nameAr: "حل المشكلات",
            mark: "bulb",
            color: "#c084fc",
        },
        {
            name: "Decision Support",
            nameAr: "دعم القرار",
            mark: "target",
            color: "#00cdb5",
        },
    ];
    const badges = [];
    let halfWidth = 1;
    let halfHeight = 1;
    let wide = true;
    let layoutWide = null;
    const hero = document.querySelector(".hero");
    let heroHeight = 1;

    function seededRandom(seed) {
        let value = seed;
        return () => {
            value = (value * 1664525 + 1013904223) % 4294967296;
            return value / 4294967296;
        };
    }

    function drawBadge(item, isLight) {
        const surface = document.createElement("canvas");
        surface.width = 384;
        surface.height = 320;
        const context = surface.getContext("2d");
        const isArabic = root.lang === "ar";
        const accent = item.color;
        const foreground = isLight ? "#21152f" : "#f4edff";
        const backdrop = isLight ? "rgba(242,238,249,.99)" : "rgba(27,24,36,.94)";
        const frameColor = isLight
            ? new THREE.Color(accent).multiplyScalar(0.58).getStyle()
            : accent;

        context.fillStyle = backdrop;
        context.beginPath();
        context.roundRect(9, 9, 366, 302, 38);
        context.fill();
        context.strokeStyle = frameColor;
        context.globalAlpha = isLight ? 0.96 : 0.72;
        context.lineWidth = isLight ? 10 : 7;
        context.stroke();
        context.globalAlpha = 1;

        context.fillStyle = accent;
        context.strokeStyle = accent;
        context.lineWidth = 15;
        context.lineCap = "round";
        context.lineJoin = "round";

        if (item.mark === "bars") {
            [82, 132, 188].forEach((height, index) => {
                context.globalAlpha = 0.65 + index * 0.12;
                context.beginPath();
                context.roundRect(105 + index * 48, 201 - height, 30, height, 9);
                context.fill();
            });
        } else if (item.mark === "excel") {
            context.fillStyle = "#168447";
            context.beginPath();
            context.roundRect(86, 60, 212, 158, 18);
            context.fill();
            context.strokeStyle = "#ffffff";
            context.lineWidth = 13;
            context.beginPath();
            context.moveTo(127, 93);
            context.lineTo(191, 184);
            context.moveTo(191, 93);
            context.lineTo(127, 184);
            context.stroke();
            context.globalAlpha = 0.7;
            context.strokeStyle = "#d6ffe8";
            context.lineWidth = 7;
            context.strokeRect(215, 76, 55, 120);
            context.beginPath();
            context.moveTo(215, 116);
            context.lineTo(270, 116);
            context.moveTo(215, 156);
            context.lineTo(270, 156);
            context.stroke();
        } else if (item.mark === "sheets") {
            context.fillStyle = "#188038";
            context.beginPath();
            context.roundRect(104, 50, 176, 194, 19);
            context.fill();
            context.fillStyle = "#e8f5e9";
            context.fillRect(126, 92, 132, 122);
            context.strokeStyle = "#34a853";
            context.lineWidth = 8;
            for (let index = 1; index < 3; index++) {
                context.beginPath();
                context.moveTo(126 + index * 44, 92);
                context.lineTo(126 + index * 44, 214);
                context.moveTo(126, 92 + index * 40);
                context.lineTo(258, 92 + index * 40);
                context.stroke();
            }
        } else if (item.mark === "python") {
            context.fillStyle = "#3776ab";
            context.beginPath();
            context.roundRect(92, 58, 126, 101, 32);
            context.fill();
            context.fillStyle = "#ffd343";
            context.beginPath();
            context.roundRect(166, 133, 126, 101, 32);
            context.fill();
            context.fillStyle = "#f4edff";
            context.beginPath();
            context.arc(188, 88, 8, 0, Math.PI * 2);
            context.arc(196, 202, 8, 0, Math.PI * 2);
            context.fill();
        } else if (item.mark === "database") {
            context.beginPath();
            context.ellipse(192, 81, 91, 34, 0, 0, Math.PI * 2);
            context.fill();
            context.fillRect(101, 81, 182, 120);
            context.beginPath();
            context.ellipse(192, 201, 91, 34, 0, 0, Math.PI);
            context.fill();
            context.strokeStyle = isLight ? "#f9f7fc" : "#282330";
            context.lineWidth = 9;
            context.beginPath();
            context.ellipse(192, 122, 91, 34, 0, 0, Math.PI);
            context.ellipse(192, 163, 91, 34, 0, 0, Math.PI);
            context.stroke();
        } else if (item.mark === "script") {
            context.font = "800 150px Inter, Arial, sans-serif";
            context.textAlign = "center";
            context.fillText("<", 143, 190);
            context.fillText(">", 242, 190);
            context.lineWidth = 12;
            context.beginPath();
            context.moveTo(193, 83);
            context.lineTo(170, 206);
            context.stroke();
        } else if (
            item.mark === "nodes" ||
            item.mark === "network" ||
            item.mark === "git"
        ) {
            const paths =
                item.mark === "git"
                    ? [
                        [125, 79],
                        [125, 190],
                        [260, 79],
                        [260, 190],
                        [125, 135, 260, 135],
                    ]
                    : [
                        [105, 83],
                        [191, 65],
                        [277, 83],
                        [126, 187],
                        [244, 190],
                        [191, 127],
                    ];
            context.strokeStyle = accent;
            context.lineWidth = 12;
            context.globalAlpha = 0.8;
            context.beginPath();
            if (item.mark === "git") {
                context.moveTo(125, 79);
                context.lineTo(125, 190);
                context.moveTo(260, 79);
                context.lineTo(260, 190);
                context.moveTo(125, 135);
                context.lineTo(260, 135);
            } else {
                context.moveTo(paths[0][0], paths[0][1]);
                context.lineTo(paths[5][0], paths[5][1]);
                context.lineTo(paths[2][0], paths[2][1]);
                context.moveTo(paths[3][0], paths[3][1]);
                context.lineTo(paths[5][0], paths[5][1]);
                context.lineTo(paths[4][0], paths[4][1]);
            }
            context.stroke();
            context.globalAlpha = 1;
            paths.slice(0, item.mark === "git" ? 4 : 6).forEach(([x, y]) => {
                context.beginPath();
                context.arc(x, y, 19, 0, Math.PI * 2);
                context.fill();
            });
        } else if (item.mark === "search") {
            context.beginPath();
            context.arc(165, 119, 63, 0, Math.PI * 2);
            context.stroke();
            context.lineWidth = 20;
            context.beginPath();
            context.moveTo(211, 166);
            context.lineTo(276, 231);
            context.stroke();
            context.fillStyle = accent;
            context.beginPath();
            context.arc(165, 119, 12, 0, Math.PI * 2);
            context.fill();
        } else if (item.mark === "bulb") {
            context.beginPath();
            context.arc(192, 116, 61, Math.PI, 0);
            context.lineTo(239, 174);
            context.lineTo(225, 193);
            context.lineTo(159, 193);
            context.lineTo(145, 174);
            context.closePath();
            context.fill();
            context.fillRect(163, 203, 58, 14);
            context.fillRect(171, 225, 42, 13);
        } else {
            context.beginPath();
            context.arc(192, 130, 76, 0, Math.PI * 2);
            context.stroke();
            context.lineWidth = 11;
            context.beginPath();
            context.arc(192, 130, 43, 0, Math.PI * 2);
            context.stroke();
            context.fillStyle = accent;
            context.beginPath();
            context.arc(192, 130, 12, 0, Math.PI * 2);
            context.fill();
        }

        context.globalAlpha = 1;
        context.textAlign = "center";
        context.direction = isArabic ? "rtl" : "ltr";
        context.fillStyle = foreground;
        context.font = isArabic
            ? "700 31px Cairo, Arial, sans-serif"
            : "700 29px Inter, Arial, sans-serif";
        context.fillText(isArabic ? item.nameAr : item.name, 192, 280, 330);

        const texture = new THREE.CanvasTexture(surface);
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        return texture;
    }

    function clearBadges() {
        badges.forEach((badge) => {
            badge.traverse((child) => {
                if (child.geometry) child.geometry.dispose();
                if (child.material) {
                    if (child.material.map) child.material.map.dispose();
                    child.material.dispose();
                }
            });
            cloud.remove(badge);
        });
        badges.length = 0;
    }

    function buildBadges(isLight) {
        clearBadges();
        const largeCopies = (wide ? items.slice(0, 12) : items.slice(0, 4)).map(
            (item) => ({ item, sizeFactor: wide ? 1.12 : 0.22, large: true }),
        );
        const smallCopies = (
            wide
                ? items.flatMap((item) => [item, item, item, item])
                : items.slice(0, 8)
        ).map((item, index) => ({
            item,
            sizeFactor: wide ? 0.34 + (index % 3) * 0.07 : 0.22,
            large: false,
        }));
        const textures = new Map();
        const copies = [...largeCopies, ...smallCopies];
        const random = seededRandom(28741);
        for (let index = largeCopies.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(random() * (index + 1));
            [copies[index], copies[swapIndex]] = [copies[swapIndex], copies[index]];
        }
        for (let index = copies.length - 1; index > largeCopies.length; index--) {
            const swapIndex =
                largeCopies.length +
                Math.floor(random() * (index - largeCopies.length + 1));
            [copies[index], copies[swapIndex]] = [copies[swapIndex], copies[index]];
        }

        copies.forEach(({ item, sizeFactor, large }, index) => {
            const group = new THREE.Group();
            group.userData.random = [
                random(),
                random(),
                random(),
                random(),
                random(),
            ];
            group.userData.baseX = 0;
            group.userData.baseY = 0;
            group.userData.depth = (random() - 0.5) * 0.8;
            group.userData.baseScale = wide ? 0.7 : 0.5 + random() * 0.1;
            group.userData.sizeFactor = sizeFactor;
            group.userData.large = large;
            group.scale.setScalar(group.userData.baseScale);
            const zAngles = [-Math.PI / 4, -0.42, -0.18, 0.18, 0.42, Math.PI / 4];
            group.rotation.set(
                (random() - 0.5) * 0.8,
                (random() - 0.5) * 1.2,
                zAngles[Math.floor(random() * zAngles.length)],
            );
            group.userData.baseRotationX = group.rotation.x;
            group.userData.baseRotationY = group.rotation.y;
            group.userData.baseRotationZ = group.rotation.z;
            group.userData.materials = [];
            const tileOpacity = large ? 0.42 : 0.32;
            const faceOpacity = large ? 1 : 0.94;

            const tile = new THREE.Mesh(
                new THREE.BoxGeometry(1.78, 1.48, 0.2),
                new THREE.MeshPhongMaterial({
                    color: new THREE.Color(item.color),
                    transparent: true,
                    opacity: tileOpacity,
                    shininess: 95,
                }),
            );
            group.userData.materials.push({
                material: tile.material,
                opacity: tileOpacity,
            });
            group.add(tile);
            const outlineColor = new THREE.Color(item.color);
            if (isLight) outlineColor.multiplyScalar(0.58);
            const outline = new THREE.LineSegments(
                new THREE.EdgesGeometry(tile.geometry),
                new THREE.LineBasicMaterial({
                    color: outlineColor,
                    transparent: true,
                    opacity: 0.95,
                }),
            );
            group.userData.materials.push({
                material: outline.material,
                opacity: 0.95,
            });
            group.add(outline);
            const faceMaterial = new THREE.MeshBasicMaterial({
                map:
                    textures.get(item.name) ||
                    (textures.set(item.name, drawBadge(item, isLight)),
                        textures.get(item.name)),
                side: THREE.FrontSide,
                transparent: true,
                opacity: faceOpacity,
            });
            group.userData.materials.push({
                material: faceMaterial,
                opacity: faceOpacity,
            });
            const front = new THREE.Mesh(
                new THREE.PlaneGeometry(1.7, 1.4),
                faceMaterial,
            );
            front.position.z = 0.105;
            group.add(front);

            cloud.add(group);
            badges.push(group);
        });
        layoutWide = wide;
        placeBadges();
    }
    buildBadges(root.dataset.theme === "light");

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    if (canParallax) {
        addEventListener(
            "pointermove",
            (event) => {
                mouse.targetX = event.clientX / innerWidth - 0.5;
                mouse.targetY = event.clientY / innerHeight - 0.5;
            },
            { passive: true },
        );
        document.documentElement.addEventListener(
            "pointerleave",
            () => {
                mouse.targetX = 0;
                mouse.targetY = 0;
            },
            { passive: true },
        );
    }

    function placeBadges() {
        if (!badges.length) return;
        const random = seededRandom(wide ? 91827 : 51943);
        const safeRects = [
            ...document.querySelectorAll(
                ".hero-badge, .hero-title, .hero-description, .hero-cta, .hero-note, .trust, nav",
            ),
        ].map((element) => {
            const rect = element.getBoundingClientRect();
            const position = getComputedStyle(element).position;
            const documentOffset =
                position === "fixed" || position === "sticky"
                    ? Math.min(scrollY, element.offsetTop)
                    : scrollY;
            return {
                left: rect.left / innerWidth,
                right: rect.right / innerWidth,
                top: (rect.top + documentOffset) / innerHeight,
                bottom: (rect.bottom + documentOffset) / innerHeight,
            };
        });
        const textSide = root.dir === "rtl" ? 1 : -1;
        const emptySide = -textSide;
        const smallCount = wide
            ? badges.filter((badge) => !badge.userData.large).length
            : badges.length;
        const occupied = [];
        let largeIndex = 0;
        let smallIndex = 0;

        badges.forEach((badge) => {
            let preferredX;
            let preferredY;
            if (wide && badge.userData.large) {
                const column = largeIndex % 3;
                const lane = Math.floor(largeIndex / 3);
                const acrossEmptySide = 0.62 + column * 0.135;
                preferredX = emptySide < 0 ? 1 - acrossEmptySide : acrossEmptySide;
                preferredY =
                    0.125 +
                    ((lane + 0.5) / 4) * 0.75 +
                    Math.sin((column / 3 + lane * 0.12) * Math.PI * 2) * 0.018;
                largeIndex++;
            } else {
                const column = smallIndex % 16;
                const lane = Math.floor(smallIndex / 16);
                preferredX = 0.035 + ((column + 0.5) / 16) * 0.93;
                preferredY =
                    0.08 +
                    ((lane + 0.5) / 3) * 0.84 +
                    Math.sin((column / 16 + lane * 0.1) * Math.PI * 2) * 0.02;
                smallIndex++;
            }

            const footprint = (candidate) => {
                const proximity = textSide > 0 ? 1 - candidate : candidate;
                const growth = THREE.MathUtils.clamp(proximity, 0, 1);
                const scale = 0.2 + growth * badge.userData.sizeFactor;
                const perspective =
                    camera.position.z / (camera.position.z - (-3 + growth * 6 + 0.15));
                const diagonal = Math.hypot(1.78, 1.48) * scale * perspective;
                return {
                    proximity,
                    growth,
                    scale,
                    radiusX: diagonal / (4 * halfWidth),
                    radiusY: diagonal / (4 * halfHeight),
                };
            };
            let position = null;
            const gridColumns = wide ? 16 : 4;
            const gridRows = wide ? 3 : Math.ceil(smallCount / gridColumns);
            const attempts = wide && badge.userData.large ? 48 : smallCount;
            for (let attempt = 0; attempt < attempts; attempt++) {
                let x = preferredX;
                let y = preferredY;
                if (wide && badge.userData.large) {
                    const slot = (largeIndex - 1 + attempt) % 12;
                    const column = slot % 3;
                    const lane = Math.floor(slot / 3);
                    const acrossEmptySide = 0.62 + column * 0.135;
                    x = emptySide < 0 ? 1 - acrossEmptySide : acrossEmptySide;
                    y = 0.125 + ((lane + 0.5) / 4) * 0.75;
                } else if (attempt > 0 || !wide) {
                    const slot = wide
                        ? (smallIndex - 1 + attempt) % (gridColumns * gridRows)
                        : (smallIndex - 1 + attempt) % smallCount;
                    const column = slot % gridColumns;
                    const lane = Math.floor(slot / gridColumns);
                    x = 0.035 + ((column + 0.5) / gridColumns) * 0.93;
                    y =
                        0.08 +
                        ((lane + 0.5) / gridRows) * 0.84 +
                        Math.sin((column / gridColumns + lane * 0.1) * Math.PI * 2) * 0.02;
                    if (attempt > 0) {
                        x += (random() - 0.5) * (wide ? 0.012 : 0.025);
                        y += (random() - 0.5) * 0.018;
                    }
                }
                let { growth: candidateGrowth, radiusX, radiusY } = footprint(x);
                x = THREE.MathUtils.clamp(x, radiusX + 0.01, 1 - radiusX - 0.01);
                ({ growth: candidateGrowth, radiusX, radiusY } = footprint(x));
                y = THREE.MathUtils.clamp(y, radiusY + 0.01, 1 - radiusY - 0.01);
                const overlaps = occupied.some(
                    (other) =>
                        Math.abs(x - other.x) < radiusX + other.radiusX + 8 / innerWidth &&
                        Math.abs(y - other.y) < radiusY + other.radiusY + 8 / innerHeight,
                );
                if (!overlaps) {
                    position = { x, y, radiusX, radiusY };
                    break;
                }
            }
            if (!position) {
                const originalSizeFactor = badge.userData.sizeFactor;
                const scaleSteps = badge.userData.large
                    ? [0.85, 0.7, 0.55, 0.4]
                    : [0.8, 0.65, 0.5];
                for (const scaleFactor of scaleSteps) {
                    badge.userData.sizeFactor = originalSizeFactor * scaleFactor;
                    for (let attempt = 0; attempt < 144 && !position; attempt++) {
                        const angle = attempt * 2.399963229728653;
                        const radius = 0.025 + 0.009 * Math.sqrt(attempt);
                        let x = THREE.MathUtils.clamp(
                            preferredX + Math.cos(angle) * radius,
                            0.05,
                            0.95,
                        );
                        let y = THREE.MathUtils.clamp(
                            preferredY + Math.sin(angle) * radius,
                            0.08,
                            0.92,
                        );
                        let { radiusX, radiusY } = footprint(x);
                        x = THREE.MathUtils.clamp(x, radiusX + 0.01, 1 - radiusX - 0.01);
                        y = THREE.MathUtils.clamp(y, radiusY + 0.01, 1 - radiusY - 0.01);
                        ({ radiusX, radiusY } = footprint(x));
                        if (
                            !occupied.some(
                                (other) =>
                                    Math.abs(x - other.x) <
                                    radiusX + other.radiusX + 8 / innerWidth &&
                                    Math.abs(y - other.y) <
                                    radiusY + other.radiusY + 8 / innerHeight,
                            )
                        ) {
                            position = {
                                x,
                                y,
                                radiusX,
                                radiusY,
                                sizeFactor: badge.userData.sizeFactor,
                            };
                        }
                    }
                    if (position) break;
                }
                badge.userData.sizeFactor = originalSizeFactor;
            }
            if (!position) {
                badge.userData.baseOpacity = 0;
                badge.userData.visibleAtTop = false;
                badge.userData.baseX = 0;
                badge.userData.baseY = 0;
                badge.userData.depth = -1.5;
                badge.userData.baseScale = 0;
                badge.userData.normalizedX = 0.5;
                badge.userData.normalizedY = 0.5;
                badge.userData.edgeSide = 0;
                badge.userData.edgeRank = Number.POSITIVE_INFINITY;
                badge.userData.edgeX = 0;
                badge.userData.edgeY = 0;
                return;
            }
            let { x, y } = position;
            if (position.sizeFactor) badge.userData.sizeFactor = position.sizeFactor;
            let { growth: waveGrowth, scale, radiusX, radiusY } = footprint(x);
            const emptyProximity = textSide > 0 ? 1 - x : x;
            waveGrowth = THREE.MathUtils.clamp(emptyProximity, 0, 1);
            scale = 0.2 + waveGrowth * badge.userData.sizeFactor;
            ({ radiusX, radiusY } = footprint(x));
            const overlapsContent =
                waveGrowth > 0.12 &&
                safeRects.some(
                    (rect) =>
                        x + radiusX > rect.left - 0.018 &&
                        x - radiusX < rect.right + 0.018 &&
                        y + radiusY > rect.top - 0.018 &&
                        y - radiusY < rect.bottom + 0.018,
                );
            occupied.push({ x, y, radiusX, radiusY });
            badge.userData.visibleAtTop = true;
            badge.userData.baseScale = 0.2 + waveGrowth * badge.userData.sizeFactor;
            badge.userData.depth = -3 + waveGrowth * 6 + (random() - 0.5) * 0.5;
            badge.userData.baseX = (x - 0.5) * 2 * halfWidth;
            badge.userData.baseY = (0.5 - y) * 2 * halfHeight;
            badge.userData.normalizedX = x;
            badge.userData.normalizedY = y;
            badge.userData.edgeSide = x < 0.5 ? -1 : 1;
            badge.userData.baseOpacity = overlapsContent
                ? 0.1
                : 0.35 + waveGrowth * 0.65;
        });

        [-1, 1].forEach((side) => {
            const sideBadges = badges
                .filter(
                    (badge) =>
                        badge.userData.visibleAtTop && badge.userData.edgeSide === side,
                )
                .sort((a, b) =>
                    side < 0
                        ? a.userData.normalizedX - b.userData.normalizedX
                        : b.userData.normalizedX - a.userData.normalizedX,
                );
            sideBadges.forEach((badge, index) => {
                badge.userData.edgeRank = index;
                badge.userData.edgeX =
                    side * (halfWidth - Math.max(1.6, halfWidth * 0.18));
                badge.userData.edgeY =
                    halfHeight *
                    (0.78 - index * (1.56 / Math.max(sideBadges.length - 1, 1)));
            });
        });

        badges.forEach((badge) => {
            const opacity = badge.userData.baseOpacity * (wide ? 0.95 : 0.82);
            badge.userData.materials.forEach((entry) => {
                entry.material.userData.baseOpacity = entry.opacity * opacity;
                entry.material.opacity = entry.material.userData.baseOpacity;
            });
        });
    }

    function size() {
        const width = innerWidth;
        const height = innerHeight;
        wide = width > 900;
        if (layoutWide !== wide) buildBadges(root.dataset.theme === "light");
        renderer.setPixelRatio(
            coarsePointer ? 1 : Math.min(devicePixelRatio, 1.75),
        );
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        halfHeight = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        halfWidth = halfHeight * camera.aspect;
        rig.scale.setScalar(1);
        heroHeight = hero ? hero.offsetHeight : height;
        placeBadges();
        if (reduce) frame(0);
    }
    function frame(timestamp) {
        const time = timestamp * 0.001 * (reduce ? 0 : 1);
        mouse.x = THREE.MathUtils.lerp(mouse.x, mouse.targetX, 0.08);
        mouse.y = THREE.MathUtils.lerp(mouse.y, mouse.targetY, 0.08);
        const pointerMotion = canParallax ? 1 : 0;
        const scrollProgress = Math.min(
            scrollY / Math.max(heroHeight, innerHeight),
            1,
        );
        rig.position.x = mouse.x * 0.45 * pointerMotion;
        rig.position.y = -mouse.y * 0.35 * pointerMotion;

        rig.rotation.y = mouse.x * 0.09 * pointerMotion;
        rig.rotation.x = -mouse.y * 0.07 * pointerMotion;

        cloud.rotation.set(0, 0, 0);
        if (!wide && scrollProgress > 0.96) return;

        badges.forEach((badge, index) => {
            const progress = scrollProgress;
            const mobileFade = wide
                ? 1
                : 1 - THREE.MathUtils.smoothstep(progress, 0.12, 0.78);
            const phaseFade =
                wide && badge.userData.edgeRank > 2
                    ? 1 - THREE.MathUtils.smoothstep(progress, 0.18, 0.95)
                    : 1;
            const phase = time * 0.7 + badge.userData.random[0] * Math.PI * 2;
            const depthFactor = THREE.MathUtils.mapLinear(
                badge.userData.depth,
                -3,
                3,
                0.55,
                1.2,
            );
            const depth = THREE.MathUtils.clamp(
                (badge.userData.depth + 2.25) / 4.5,
                0,
                1,
            );
            const parallaxX = mouse.x * (0.12 + depth * 0.38) * pointerMotion;
            const parallaxY = -mouse.y * (0.08 + depth * 0.24) * pointerMotion;
            badge.position.set(
                badge.userData.baseX +
                parallaxX +
                Math.sin(phase * 0.6) * 0.045 * pointerMotion,
                badge.userData.baseY +
                parallaxY +
                Math.sin(phase) * 0.11 * pointerMotion,
                badge.userData.depth,
            );
            badge.rotation.x =
                badge.userData.baseRotationX +
                Math.sin(phase * 0.8) * 0.035 +
                mouse.y * 0.45 * pointerMotion * depthFactor;
            badge.rotation.y =
                badge.userData.baseRotationY +
                Math.cos(phase * 0.7) * 0.045 +
                mouse.x * 0.55 * pointerMotion * depthFactor;
            badge.rotation.z =
                badge.userData.baseRotationZ +
                Math.sin(phase * 0.5) * 0.025 +
                mouse.x * 0.18 * pointerMotion * depthFactor;
            badge.scale.setScalar(badge.userData.baseScale * mobileFade);
            badge.userData.materials.forEach((entry) => {
                entry.material.opacity =
                    entry.material.userData.baseOpacity * mobileFade * phaseFade;
            });
        });

        fillLight.position.x = -5 + Math.sin(time * 0.3) * 1.2;
        canvas.style.setProperty(
            "--o",
            (wide
                ? 1
                : 1 - THREE.MathUtils.smoothstep(scrollProgress, 0.12, 0.95)
            ).toFixed(2),
        );
        renderer.render(scene, camera);
    }

    let animationFrame = null;
    let running = true;
    const loop = (timestamp) => {
        frame(timestamp);
        animationFrame = running ? requestAnimationFrame(loop) : null;
    };
    const start = () => {
        if (reduce) return;
        if (!animationFrame) animationFrame = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", () => {
        running = !document.hidden;
        if (running) start();
    });
    addEventListener("resize", size);
    if (hero && window.ResizeObserver) {
        new ResizeObserver(() => {
            heroHeight = hero.offsetHeight;
            placeBadges();
        }).observe(hero);
    }
    function refreshWhenFontsReady() {
        if (!document.fonts || !document.fonts.load) return;
        const ar = root.lang === "ar";
        const font = ar ? "700 31px Cairo" : "700 29px Inter";
        const sample = ar ? "تحليل البيانات" : "Power BI";
        if (document.fonts.check(font, sample)) return;
        document.fonts
            .load(font, sample)
            .then(() => {
                if ((root.lang === "ar") === ar)
                    buildBadges(root.dataset.theme === "light");
            })
            .catch(() => { });
    }
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => placeBadges());
    }
    new MutationObserver(() => {
        buildBadges(root.dataset.theme === "light");
        refreshWhenFontsReady();
        if (reduce) frame(0);
    }).observe(root, {
        attributes: true,
        attributeFilter: ["data-theme", "lang", "dir"],
    });
    size();
    refreshWhenFontsReady();
    start();
    canvas.classList.add("on");
})();
