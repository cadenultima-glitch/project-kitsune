from core.registry import CommandRegistry
from commands.general import register_general


class KitsuneEngine:

    def __init__(self):

        self.registry = CommandRegistry()
        self.running = True
        self.history = []

        self.load_commands()


    def load_commands(self):
        register_general(self.registry)


    def run(self):

        print("""
╔══════════════════════════╗
║ 🦊 Project Kitsune CLI   ║
║        v2.0.0            ║
╚══════════════════════════╝
""")

        while self.running:

            command = input("🦊 kit> ")

            if command:
                self.execute(command)


    def execute(self,text):

        parts = text.split()

        name = parts[0]
        args = parts[1:]

        self.history.append(text)

        command = self.registry.find(name)

        if command:
            command["function"](self,args)

        else:
            print("Unknown command:", name)
