# Aider Integration

This chatbot is integrated with [Aider](https://aider.chat), an AI coding agent that can make intelligent code changes in the repository.

## How It Works

When you ask the chatbot to modify code, create files, or fix bugs, it uses the `runAiderTask` tool which:

1. **Spawns Aider** as a child process with the task description
2. **Streams output** in real-time to the chat interface
3. **Never asks for approval** - Aider runs with `--yes-always` flag
4. **Makes changes directly** to the codebase in `apps/web/`

## Configuration

Aider is configured to:
- **Never prompt for approval**: Uses `--yes-always` flag
- **Use Claude Sonnet 3.5**: Configured model for best coding performance
- **Work in `apps/web` directory**: All code changes happen in the web app
- **No auto-commits**: Commits are disabled when called from UI (use git manually if needed)

## Environment Variables

Make sure `ANTHROPIC_API_KEY` is set in `.env.local`:

```bash
ANTHROPIC_API_KEY=your-anthropic-api-key-here
```

This is the same API key used by Aider and the chatbot.

## Security

- **Path validation**: File paths are validated to prevent directory traversal attacks
- **Authentication required**: Only authenticated users can trigger Aider tasks
- **Restricted working directory**: Aider only operates within `apps/web/`

## Usage Examples

### Creating a new component
```
User: Create a new Button component in apps/web/app/components/Button
```

### Fixing a bug
```
User: Fix the validation error in the search form
```

### Adding a feature
```
User: Add a filter for price range to the listings page
```

## Limitations

- Aider runs in a separate process, so there's a small startup overhead
- Long-running tasks may timeout (max 5 minutes)
- File changes are made directly - use git to review before committing
- Only works locally (requires `aider` CLI to be installed)

## Troubleshooting

### Aider not found
Make sure Aider is installed:
```bash
pip install aider-chat
```

### Permission errors
Check that the `apps/web` directory is writable and that Aider has access to it.

### Timeout errors
For very large tasks, consider breaking them into smaller steps.

