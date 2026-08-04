export default defineContentScript({
  matches: ['https://leetcode.com/problems/*'],
  runAt: 'document_idle',
  main() {
    console.log('LeetSync content script loaded');
  },
});
