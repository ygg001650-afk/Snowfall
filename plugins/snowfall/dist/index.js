({__plugin:null,__load(){if(this.__plugin)return this.__plugin;this.__plugin=(function () {
'use strict';
const locales = unbound.i18n.createLocales({"SNOWFALL_ENABLED":"Enable snowfall","SNOWFALL_ENABLED_SUBTITLE":"Show falling snow behind chat messages.","SNOWFALL_DENSITY":"Snow density","SNOWFALL_DENSITY_SUBTITLE":"Choose how many snowflakes appear.","SNOWFALL_LIGHT":"Light","SNOWFALL_MEDIUM":"Medium","SNOWFALL_HEAVY":"Heavy"});
const messages = locales.messages;
const format = locales.format;
const useMessages = locales.useMessages;const predicates = {};
let actions = {};
function __registerActions(next) {
	actions = next;
}
const defined = unbound.storage.define({
	"kind": "settings",
	"properties": {
		"enabled": {
			"kind": "boolean",
			"displayAs": "switch",
			"title": "SNOWFALL_ENABLED",
			"subtitle": "SNOWFALL_ENABLED_SUBTITLE",
			"default": true
		},
		"density": {
			"kind": "choice",
			"displayAs": "radio",
			"title": "SNOWFALL_DENSITY",
			"subtitle": "SNOWFALL_DENSITY_SUBTITLE",
			"default": "medium",
			"options": [
				{
					"const": "light",
					"title": "SNOWFALL_LIGHT"
				},
				{
					"const": "medium",
					"title": "SNOWFALL_MEDIUM"
				},
				{
					"const": "heavy",
					"title": "SNOWFALL_HEAVY"
				}
			]
		}
	}
});
const settings = defined.values;
const useSetting = defined.useSetting;
const resetSettings = defined.reset;
function SettingsPanel() {
	return React.createElement(unbound.ui.SchemaPanel, {
		settings: defined,
		messages,
		useMessages,
		predicates,
		actions,
		pluginId: addon.id
	});
}var FLAKE_COUNTS = {
    light: 12,
    medium: 22,
    heavy: 34
};
function Snowflake(param) {
    var index = param.index, height = param.height;
    var progress = React.useRef(new ReactNative.Animated.Value(0)).current;
    React.useEffect(()=>{
        var duration = 6500 + index * 431 % 4200;
        var animation = ReactNative.Animated.loop(ReactNative.Animated.sequence([
            ReactNative.Animated.delay(index * 173 % 1800),
            ReactNative.Animated.timing(progress, {
                toValue: 1,
                duration,
                useNativeDriver: true
            }),
            ReactNative.Animated.timing(progress, {
                toValue: 0,
                duration: 0,
                useNativeDriver: true
            })
        ]));
        animation.start();
        return ()=>animation.stop();
    }, [
        height,
        index,
        progress
    ]);
    var left = index * 37.7 % 100;
    var size = 2 + index % 4;
    var drift = (index % 5 - 2) * 13;
    return /*#__PURE__*/ React.createElement(ReactNative.Animated.View, {
        pointerEvents: "none",
        style: {
            position: 'absolute',
            left: `${left}%`,
            top: -12,
            width: size,
            height: size,
            borderRadius: size,
            backgroundColor: 'rgba(255,255,255,0.9)',
            opacity: progress.interpolate({
                inputRange: [
                    0,
                    0.12,
                    0.85,
                    1
                ],
                outputRange: [
                    0,
                    0.9,
                    0.9,
                    0
                ]
            }),
            transform: [
                {
                    translateY: progress.interpolate({
                        inputRange: [
                            0,
                            1
                        ],
                        outputRange: [
                            -12,
                            height
                        ]
                    })
                },
                {
                    translateX: progress.interpolate({
                        inputRange: [
                            0,
                            1
                        ],
                        outputRange: [
                            0,
                            drift
                        ]
                    })
                }
            ]
        }
    });
}
function SnowfallOverlay() {
    var height = ReactNative.useWindowDimensions().height;
    if (!settings.enabled) return null;
    var density = settings.density ?? 'medium';
    var count = FLAKE_COUNTS[density] ?? FLAKE_COUNTS.medium;
    return /*#__PURE__*/ React.createElement(ReactNative.View, {
        pointerEvents: "none",
        style: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden'
        }
    }, Array.from({
        length: count
    }, (_, index)=>/*#__PURE__*/ React.createElement(Snowflake, {
            key: index,
            index: index,
            height: height
        })));
}/**
 * Adds the snowfall to Discord's message renderer, not the keyboard or input.
 * The overlay is the first child so it sits behind the rendered chat content.
 */ function patchChatMessages() {
    var MessagesRenderer = unbound.metro.findByFilePath('modules/messages/native/MessagesRenderer.tsx');
    if (!MessagesRenderer?.default) {
        logger.warn('Snowfall skipped: Discord moved MessagesRenderer.');
        return;
    }
    unbound.patcher.react.after(MessagesRenderer, 'default', (param)=>{
        var result = param.result;
        return /*#__PURE__*/ React.createElement(ReactNative.View, {
            pointerEvents: "box-none",
            style: {
                flex: 1,
                position: 'relative',
                overflow: 'hidden'
            }
        }, /*#__PURE__*/ React.createElement(SnowfallOverlay, null), result);
    });
}function start() {
    patchChatMessages();
}
function stop() {
    unbound.patcher.unpatchAll();
}
return {
  SettingsPanel: SettingsPanel,
  start: start,
  stop: stop
};
})();return this.__plugin;}})