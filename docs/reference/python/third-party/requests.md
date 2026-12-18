# Requests

Requests provides synchronous HTTP client APIs. Install `requests`. Send parameters using the appropriate URL, form or JSON interface, and choose explicit timeouts.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `requests.get(url,params=None,timeout=...)` | Send a GET request with optional query parameters and return a Response. |
| `requests.post(url,data=None,json=None,timeout=...)` | Send a form or binary body with `data`, or JSON with `json`. |
| `requests.Session()` | Manage shared client settings, cookies and connection pooling. |
| `response.status_code, headers, url` | Inspect status, headers and final response URL. |
| `response.content, text, json()` | Read bytes, decoded text, or parsed JSON. |
| `response.raise_for_status()` | Raise HTTPError for unsuccessful 4xx/5xx HTTP responses. |
| `stream=True, response.iter_content(chunk_size=...)` | Consume a response body incrementally. Close the response when finished. |
| `requests.Request(...).prepare()` | Construct a prepared request without sending it. |

## Examples

Prepare a request to inspect how options encode into a URL and body without network access.

```python
import requests
from urllib.parse import parse_qs, urlsplit

request = requests.Request("GET", "https://example.com/", params={"q": "a b"})
prepared = request.prepare()
assert prepared.method == "GET"
assert parse_qs(urlsplit(prepared.url).query) == {"q": ["a b"]}

post = requests.Request("POST", "https://example.com/", json={"count": 3}).prepare()
assert post.headers["Content-Type"] == "application/json"
```

Fetch a public example page (requires an Internet connection).

```python
import requests

with requests.Session() as session:
    response = session.get("https://example.com/", timeout=(5, 10))
    response.raise_for_status()
    print(response.status_code, response.url)
    print(response.text[:100])
```

## Common Mistakes

- Requests has no default request timeout. The read timeout measures inactivity while reading, rather than limiting the whole download.
- A successful JSON parse does not imply HTTP success. Check status independently. `response.json()` can raise on malformed or non-JSON bodies.
- Leave TLS verification enabled. Session and response context managers help release network resources.
- `response.text` uses a selected or inferred encoding. Use bytes for binary content. Close streamed responses even if you stop early.

## Related Topics

- [json](../standard-library/text-parsing-and-serialization/json.md)
- [Strings and Bytes](../core/strings-and-bytes.md)
- [Exception Handling](../core/exception-handling.md)

## References

- [Requests API](https://requests.readthedocs.io/en/latest/api/)
- [Requests Quickstart](https://requests.readthedocs.io/en/latest/user/quickstart/)
