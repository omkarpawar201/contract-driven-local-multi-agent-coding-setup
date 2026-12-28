import sys
sys.path.insert(0, '.')
import pytest
from src.slugify import slugify

def test_slugify_hello_world():
    assert slugify('Hello, World!') == 'hello-world'

def test_slugify_foo_bar_baz():
    assert slugify('  foo__bar   baz! ') == 'foo-bar-baz'

def test_slugify_dashes():
    assert slugify('---') == ''