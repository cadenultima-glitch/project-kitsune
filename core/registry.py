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
