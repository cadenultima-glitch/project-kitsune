#!/bin/bash

echo "🦊 Building Project Kitsune CLI v2.0 Core..."

mkdir -p core commands plugins themes

touch core/__init__.py
touch commands/__init__.py

cat > kit.py <<'EOF'
#!/usr/bin/env python3

from core.engine import KitsuneEngine


def main():
    app = KitsuneEngine()
    app.run()


if __name__ == "__main__":
    main()
EOF


cat > core/registry.py <<'EOF'
class CommandRegistry:

    def __init__(self):
        self.commands = {}


    def register(self, name, function, description="", aliases=None):

        if aliases is None:
            aliases = []

        self.commands[name] = {
            "function": function,
            "description": description,
            "aliases": aliases
        }


    def find(self, name):

        if name in self.commands:
            return self.commands[name]

        for command in self.commands.values():
            if name in command["aliases"]:
                return command

        return None
EOF


cat > core/engine.py <<'EOF'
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
EOF


cat > commands/general.py <<'EOF'
def help_command(engine,args):

    print("\nCommands:")

    for name,data in engine.registry.commands.items():
        print(f"{name} - {data['description']}")


def version_command(engine,args):

    print("Project Kitsune CLI v2.0.0")


def about_command(engine,args):

    print("""
🦊 Project Kitsune

A futuristic fox-themed CLI environment.
""")


def exit_command(engine,args):

    print("Closing Kitsune...")
    engine.running = False



def register_general(registry):

    registry.register(
        "help",
        help_command,
        "Show commands",
        ["?"]
    )

    registry.register(
        "version",
        version_command,
        "Show version"
    )

    registry.register(
        "about",
        about_command,
        "About Kitsune"
    )

    registry.register(
        "exit",
        exit_command,
        "Exit CLI",
        ["quit"]
    )
EOF


cat > config.json <<'EOF'
{
    "username": "Caden",
    "theme": "kitsune",
    "version": "2.0.0",
    "startup_animation": true
}
EOF


touch README.md
touch CHANGELOG.md


echo "✅ Project Kitsune v2.0 Core created!"
echo "Run: python kit.py"
