auto.waitFor();

var running = false;
var worker = null;
var startTime = 0;

// =========================
// CONFIGURATION
// =========================

var useFourthSquad = confirm(
    "Squad Configuration",
    "Do you have a 4th squad?"
);

// =========================
// FLOATING WINDOW
// =========================

var w = floaty.window(
    <vertical padding="10" bg="#CC202020">

        <text
            id="title"
            text="Last War"
            textSize="18sp"
            textColor="#FFFFFF"
            gravity="center"/>

        <text
            text="Auto Hit Code Boss"
            textSize="12sp"
            textColor="#DDDDDD"
            gravity="center"
            marginBottom="8"/>

        <text
            id="status"
            text="Status : Idle"
            textSize="11sp"
            textColor="#AAAAAA"
            gravity="center"/>

        <text
            id="mode"
            text=""
            textSize="11sp"
            textColor="#AAAAAA"
            gravity="center"/>

        <text
            id="runtime"
            text="Runtime : 00:00:00"
            textSize="11sp"
            textColor="#AAAAAA"
            gravity="center"
            marginBottom="8"/>

        <button
            id="toggle"
            text="START"
            w="180"
            h="50"/>

    </vertical>
);

w.setPosition(100, 300);

ui.run(() => {
    w.mode.setText(
        useFourthSquad
            ? "Squad : 4 Squads"
            : "Squad : 3 Squads"
    );
});

// =========================
// DRAG WINDOW
// =========================

var x = 0, y = 0;
var windowX, windowY;

w.title.setOnTouchListener(function(view, event) {
    switch (event.getAction()) {
        case event.ACTION_DOWN:
            x = event.getRawX();
            y = event.getRawY();
            windowX = w.getX();
            windowY = w.getY();
            return true;

        case event.ACTION_MOVE:
            w.setPosition(
                windowX + (event.getRawX() - x),
                windowY + (event.getRawY() - y)
            );
            return true;
    }
    return true;
});

// =========================
// KEEP ALIVE
// =========================

setInterval(() => {

    if (running) {

        let sec = Math.floor((new Date().getTime() - startTime) / 1000);

        let h = Math.floor(sec / 3600);
        let m = Math.floor((sec % 3600) / 60);
        let s = sec % 60;

        let time =
            ("0" + h).slice(-2) + ":" +
            ("0" + m).slice(-2) + ":" +
            ("0" + s).slice(-2);

        ui.run(() => {
            w.runtime.setText("Runtime : " + time);
        });
    }

}, 1000);

// =========================
// RANDOM DELAY
// =========================

function randomDelay() {
    sleep(random(550, 700));

    if (random(1, 100) <= 10) {
        sleep(random(200, 500));
    }
}

// =========================
// TAP
// =========================

const RANDOM_X = 0.0010;
const RANDOM_Y = 0.0010;

function tap(px, py) {

    let offsetX = (Math.random() * 2 - 1) * RANDOM_X;
    let offsetY = (Math.random() * 2 - 1) * RANDOM_Y;

    let x = Math.round(device.width * (px + offsetX));
    let y = Math.round(device.height * (py + offsetY));

    click(x, y);

    randomDelay();
}

// =========================
// FARM LOOP
// =========================

function farmLoop() {

    while (running) {

        // Squad 1
        tap(0.5000, 0.3718);
        tap(0.4352, 0.5812);
        tap(0.1991, 0.9231);
        tap(0.5000, 0.8077);

        // Squad 2
        tap(0.5000, 0.3718);
        tap(0.4352, 0.5812);
        tap(0.4259, 0.9231);
        tap(0.5000, 0.8077);

        // Squad 3
        tap(0.5000, 0.3718);
        tap(0.4352, 0.5812);
        tap(0.6204, 0.9231);
        tap(0.5000, 0.8077);

        // Optional Squad 4
        if (useFourthSquad) {
            tap(0.5000, 0.3718);
            tap(0.4352, 0.5812);
            tap(0.8148, 0.9231);
            tap(0.5000, 0.8077);
        }
    }
}

// =========================
// START / STOP
// =========================

w.toggle.click(() => {

    if (!running) {

        running = true;
        startTime = new Date().getTime();

        ui.run(() => {
            w.toggle.setText("STOP");
            w.status.setText("Status : Running");
            w.runtime.setText("Runtime : 00:00:00");
        });

        worker = threads.start(function () {
            farmLoop();
        });

        toast(
            useFourthSquad
                ? "Automation Started (4 Squads)"
                : "Automation Started (3 Squads)"
        );

    } else {

        running = false;

        ui.run(() => {
            w.toggle.setText("START");
            w.status.setText("Status : Idle");
        });

        toast("Automation Stopped");
    }

});
