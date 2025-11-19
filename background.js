chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "startTimer") {
    console.log("startTimer", message.seconds, message.tabId, message.mode, message.colorClass);
    startTimer(message.seconds, message.tabId, message.mode, message.colorClass);
  } else if (message.action === "resetTimer") {
    console.log("resetTimer");
    chrome.alarms.clear("countdown");
    chrome.storage.local.remove(["targetTime", "currentMode", "colorClass"]);
  }
});

function startTimer(seconds, tabId, mode, colorClass) {
  if (tabId) {
    chrome.storage.local.set({ currentTabId: tabId });
  }
  const targetTime = Date.now() + seconds * 1000;
  chrome.storage.local.set({ targetTime, currentMode: mode, colorClass });

  const delayInMinutes = seconds / 60;
  console.log("delayInMinutes", delayInMinutes);
  chrome.alarms.create("countdown", { delayInMinutes });
}

chrome.alarms.onAlarm.addListener((alarm) => {
  console.log("alarm triggered", alarm.name);
  if (alarm.name === "countdown") {
    chrome.storage.local.remove(["targetTime", "currentMode", "colorClass"]);

    chrome.storage.local.get(["currentTabId"], (result) => {
      const tabId = result.currentTabId;
      console.log("Alarm finished. TabId:", tabId);

      const showNotification = (title, message) => {
        chrome.notifications.getPermissionLevel((level) => {
          if (level === "granted") {
            chrome.notifications.create({
              type: "basic",
              iconUrl: chrome.runtime.getURL("icons/icon128.png"),
              title: title || "Pomodoro Timer",
              message: message || "Time is up!",
              priority: 2
            });
          }
        });
      };

      // Manual mode
      // Always show notification to ensure user sees it
      showNotification();

      // Also try to show alert on the tab if possible
      if (tabId) {
        if (chrome.scripting && chrome.scripting.executeScript) {
          chrome.scripting
            .executeScript({
              target: { tabId },
              func: () => alert("Time is up!"),
            })
            .catch((err) => console.log("Script injection failed:", err));
        }
      }
    });
  }
});
