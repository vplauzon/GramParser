function startScript(parsingApiUrl, environment) {
    var grammar = document.getElementById('grammarText');
    var sample = document.getElementById('sampleText');
    var analysis = document.getElementById('analysisText');
    var body = document.getElementsByTagName("BODY")[0];
    var envAttribute = document.createAttribute("env");

    //  Setup environment
    envAttribute.value = environment;
    body.setAttributeNode(envAttribute);
    var scheduleAnalysis = createAnalysisScheduler(grammar, sample, analysis, parsingApiUrl);

    grammar.oninput = function () {
        scheduleAnalysis(false);
    };
    sample.oninput = function () {
        scheduleAnalysis(false);
    };
    readCookies(grammar, sample);
    scheduleAnalysis(true);
}

function setCookies(grammarText, sampleText) {
    var d = new Date();

    d.setTime(d.getTime() + (24 * 60 * 60 * 1000 * 365 * 20));

    var expires = "expires=" + d.toUTCString();

    document.cookie = "grammar=" + escape(grammarText) + ";" + expires;
    document.cookie = "sample=" + escape(sampleText) + ";" + expires;
}

function readCookies(grammar, sample) {
    var memory = {};

    if (document.cookie.trim().length > 0) {
        var parts = document.cookie.split(';');

        for (var i = 0; i !== parts.length; ++i) {
            var subParts = parts[i].split('=');

            memory[subParts[0].trim()] = unescape(subParts[1].trim());
        }
    }
    if (memory.hasOwnProperty('grammar') && typeof memory.grammar === "string") {
        grammar.value = memory.grammar;
    }
    else {
        grammar.value = '#  Sample:\nrule main = ("a".."z" | "A".."Z")*;';
    }
    if (memory.hasOwnProperty('sample') && typeof memory.sample === "string") {
        sample.value = memory.sample;
    }
    else {
        sample.value = 'abc';
    }
}

function createAnalysisScheduler(grammar, sample, analysisText, parsingApiUrl) {
    const DEBOUNCE_DELAY = 2000;
    const REQUEST_TIMEOUT = 60000;
    var timer = null;
    var revision = 0;
    var requestInProgress = false;
    var readyToAnalyze = false;

    function requestAnalysis() {
        if (requestInProgress || !readyToAnalyze) {
            return;
        }

        readyToAnalyze = false;
        requestInProgress = true;
        var requestRevision = revision;
        var request = new XMLHttpRequest();
        var inputPayload = { "grammar": grammar.value, "text": sample.value };

        function finish(message, success) {
            requestInProgress = false;
            if (requestRevision === revision) {
                analysisText.value = message;
                analysisText.classList.toggle("successAnalysis", success);
                analysisText.classList.toggle("failureAnalysis", !success);
                analysisText.classList.remove("callInProgress");
            }
            requestAnalysis();
        }

        request.onload = function () {
            if (request.status >= 200 && request.status < 300) {
                var result;
                try {
                    result = JSON.stringify(JSON.parse(request.responseText), null, 2);
                }
                catch (error) {
                    finish("Invalid JSON response: " + error.message, false);
                    return;
                }
                finish(request.status + ":  " + result, true);
            }
            else {
                finish(request.status + ":  " + request.responseText, false);
            }
        };
        request.onerror = function () {
            finish("Network error while requesting analysis.", false);
        };
        request.ontimeout = function () {
            finish("Analysis request timed out.", false);
        };
        request.onabort = function () {
            finish("Analysis request was aborted.", false);
        };

        try {
            request.open("post", parsingApiUrl, true);
            request.timeout = REQUEST_TIMEOUT;
            request.setRequestHeader("Content-Type", "application/json");
            request.setRequestHeader("Accept", "application/json");
            request.send(JSON.stringify(inputPayload));
        }
        catch (error) {
            finish("Unable to start analysis: " + error.message, false);
        }
    }

    return function scheduleAnalysis(immediate) {
        setCookies(grammar.value, sample.value);
        revision++;
        clearTimeout(timer);
        readyToAnalyze = false;
        analysisText.classList.add("callInProgress");

        if (immediate) {
            readyToAnalyze = true;
            requestAnalysis();
        }
        else {
            timer = setTimeout(function () {
                timer = null;
                readyToAnalyze = true;
                requestAnalysis();
            }, DEBOUNCE_DELAY);
        }
    };
}
