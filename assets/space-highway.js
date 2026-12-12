(function () {
    if (window.space9Started) return;
    window.space9Started = true;

    var layers = [];
    var lastCount = -1;

    // Put one canvas behind the content of each section
    function addLayer(host) {
        if (host.querySelector(":scope > canvas.space9-layer")) return;
        if (getComputedStyle(host).position === "static") host.style.position = "relative";
        host.style.isolation = "isolate";

        var canvas = document.createElement("canvas");
        canvas.className = "space9-layer";
        canvas.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;" +
            "z-index:-1;pointer-events:none;";
        host.insertBefore(canvas, host.firstChild);
        layers.push({ canvas: canvas, ctx: canvas.getContext("2d"), w: 0, h: 0, dots: [] });
    }

    // A background that would hide a canvas sitting further back
    function isSolid(el) {
        var style = getComputedStyle(el);
        if (style.backgroundImage !== "none") return true;
        var c = style.backgroundColor.match(/[\d.]+/g);
        return !!c && (c.length < 4 || +c[3] > 0.5);
    }

    function scan() {
        // Base layer for the whole page, on every route
        var root = document.getElementById("root") || document.querySelector("body > div, body > main");
        if (root) addLayer(root);

        // Extra layers inside wide blocks that have their own background
        document.querySelectorAll("body div, body main, body section, body article, body header, body footer")
            .forEach(function (el) {
                if (el === root || el.closest("nav")) return;
                var top = el.closest("header");
                if (top && top.querySelector("nav")) return; // skip only the menu bar
                if (el.offsetWidth < window.innerWidth * 0.8 || el.offsetHeight < 150) return;
                if (getComputedStyle(el).position === "fixed") return;
                if (isSolid(el)) addLayer(el);
            });

        layers = layers.filter(function (l) { return l.canvas.isConnected; });
        if (layers.length !== lastCount) {
            lastCount = layers.length;
            console.log("Space9 v7 effect active on " + lastCount + " sections");
        }
    }

    function fit(l) {
        var w = l.canvas.clientWidth, h = l.canvas.clientHeight;
        if (w === l.w && h === l.h) return;
        l.w = l.canvas.width = w;
        l.h = l.canvas.height = h;
        l.dots = [];
        var count = Math.min(400, Math.round(w * h / 9000));
        for (var i = 0; i < count; i++) {
            l.dots.push({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5
            });
        }
    }

    function draw(l) {
        var ctx = l.ctx;
        ctx.clearRect(0, 0, l.w, l.h);
        l.dots.forEach(function (p, i) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > l.w) p.vx *= -1;
            if (p.y < 0 || p.y > l.h) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = "#2563eb";
            ctx.fill();

            for (var j = i + 1; j < l.dots.length; j++) {
                var q = l.dots[j];
                var distance = Math.hypot(p.x - q.x, p.y - q.y);
                if (distance < 130) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = "rgba(37,99,235," + (1 - distance / 130) * 0.5 + ")";
                    ctx.stroke();
                }
            }
        });
    }

    function animate() {
        layers.forEach(function (l) {
            var box = l.canvas.getBoundingClientRect();
            if (box.bottom < 0 || box.top > window.innerHeight) return; // off screen
            fit(l);
            draw(l);
        });
        requestAnimationFrame(animate);
    }

    function start() {
        scan();
        setInterval(scan, 1000); // covers React re-renders and page changes
        animate();
    }

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);
})();