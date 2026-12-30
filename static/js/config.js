// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23371784599',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'finignition.com_reward',
        interstitial: 'finignition.com_inter',
        anchor: 'finignition.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'finignition.com_d1',
        bfg_quiz_home: 'finignition.com_d2',
        bfg_quiz_start: 'finignition.com_d2',
        bfg_result: 'finignition.com_d3',
        bfg_content: 'finignition.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
