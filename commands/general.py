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
