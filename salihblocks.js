class SalihExtension {
  getInfo() {
    return {
      id: 'salihblocks',
      name: 'Salih Blocks',
      color1: '#ff8800',
      blocks: [

        {
          opcode: 'hello',
          blockType: Scratch.BlockType.COMMAND,
          text: 'say hello'
        },

        {
          opcode: 'bye',
          blockType: Scratch.BlockType.COMMAND,
          text: 'say bye'
        },

        {
          opcode: 'jump',
          blockType: Scratch.BlockType.COMMAND,
          text: 'jump sprite'
        },

        {
          opcode: 'spin',
          blockType: Scratch.BlockType.COMMAND,
          text: 'spin sprite'
        },

        {
          opcode: 'grow',
          blockType: Scratch.BlockType.COMMAND,
          text: 'grow sprite'
        },

        {
          opcode: 'shrink',
          blockType: Scratch.BlockType.COMMAND,
          text: 'shrink sprite'
        },

        {
          opcode: 'red',
          blockType: Scratch.BlockType.COMMAND,
          text: 'turn red'
        },

        {
          opcode: 'blue',
          blockType: Scratch.BlockType.COMMAND,
          text: 'turn blue'
        },

        {
          opcode: 'green',
          blockType: Scratch.BlockType.COMMAND,
          text: 'turn green'
        },

        {
          opcode: 'randomMove',
          blockType: Scratch.BlockType.COMMAND,
          text: 'move random'
        },

        {
          opcode: 'beep',
          blockType: Scratch.BlockType.COMMAND,
          text: 'play beep'
        },

        {
          opcode: 'showMessage',
          blockType: Scratch.BlockType.COMMAND,
          text: 'show message [TEXT]',
          arguments: {
            TEXT: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: 'hello'
            }
          }
        },

        {
          opcode: 'randomNumber',
          blockType: Scratch.BlockType.REPORTER,
          text: 'random number'
        },

        {
          opcode: 'currentTime',
          blockType: Scratch.BlockType.REPORTER,
          text: 'current time'
        },

        {
          opcode: 'isBig',
          blockType: Scratch.BlockType.BOOLEAN,
          text: 'is sprite big?'
        },

        {
          opcode: 'moveSteps',
          blockType: Scratch.BlockType.COMMAND,
          text: 'move [NUM] steps',
          arguments: {
            NUM: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 10
            }
          }
        },

        {
          opcode: 'rotate',
          blockType: Scratch.BlockType.COMMAND,
          text: 'rotate [DEG] degrees',
          arguments: {
            DEG: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 15
            }
          }
        },

        {
          opcode: 'waitSec',
          blockType: Scratch.BlockType.COMMAND,
          text: 'wait [SEC] sec',
          arguments: {
            SEC: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 1
            }
          }
        },

        {
          opcode: 'mouseX',
          blockType: Scratch.BlockType.REPORTER,
          text: 'mouse x'
        },

        {
          opcode: 'mouseY',
          blockType: Scratch.BlockType.REPORTER,
          text: 'mouse y'
        },

        {
          opcode: 'username',
          blockType: Scratch.BlockType.REPORTER,
          text: 'username'
        },

        {
          opcode: 'version',
          blockType: Scratch.BlockType.REPORTER,
          text: 'extension version'
        }

      ]
    };
  }

  hello() {
    alert("Hello!");
  }

  bye() {
    alert("Bye!");
  }

  jump(args, util) {
    util.target.setXY(util.target.x, util.target.y + 50);
  }

  spin(args, util) {
    util.target.setDirection(util.target.direction + 90);
  }

  grow(args, util) {
    util.target.setSize(util.target.size + 20);
  }

  shrink(args, util) {
    util.target.setSize(util.target.size - 20);
  }

  red(args, util) {
    util.target.setEffect('color', 0);
  }

  blue(args, util) {
    util.target.setEffect('color', 50);
  }

  green(args, util) {
    util.target.setEffect('color', 100);
  }

  randomMove(args, util) {
    util.target.setXY(
      Math.random() * 300 - 150,
      Math.random() * 200 - 100
    );
  }

  beep() {
    const audio = new Audio(
      "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg"
    );
    audio.play();
  }

  showMessage(args) {
    alert(args.TEXT);
  }

  randomNumber() {
    return Math.floor(Math.random() * 100);
  }

  currentTime() {
    return new Date().toLocaleTimeString();
  }

  isBig(args, util) {
    return util.target.size > 100;
  }

  moveSteps(args, util) {
    util.target.x += Number(args.NUM);
  }

  rotate(args, util) {
    util.target.setDirection(
      util.target.direction + Number(args.DEG)
    );
  }

  waitSec(args) {
    return new Promise(resolve => {
      setTimeout(resolve, Number(args.SEC) * 1000);
    });
  }

  mouseX() {
    return Scratch.vm.runtime.ioDevices.mouse.getScratchX();
  }

  mouseY() {
    return Scratch.vm.runtime.ioDevices.mouse.getScratchY();
  }

  username() {
    return "Salih";
  }

  version() {
    return "v1.0";
  }
}

Scratch.extensions.register(new SalihExtension());