export default {
  root: {
    type: 'Text',
    data: {
      style: {
        fontSize: 16,
        color: '#333333',
        textAlign: 'left',
        padding: {
          top: 16,
          bottom: 16,
          left: 24,
          right: 24,
        },
      },
      props: {
        text: 'Hello from Vue.js EmailBuilder!',
        markdown: false,
      },
    },
  },
};
