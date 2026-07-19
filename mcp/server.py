from mcp.server.fastmcp import FastMCP
from tools.status_tool import check_api_status
from logging_config import logger

mcp = FastMCP("Stock AI Assistant")

@mcp.tool()
async def api_status():
    """Return status from the local Node API."""
    logger.info("Calling local API")
    return await check_api_status()

@mcp.tool()
def hello():
    return "Hello from local MCP server"

if __name__ == "__main__":
    mcp.run(transport="stdio")
