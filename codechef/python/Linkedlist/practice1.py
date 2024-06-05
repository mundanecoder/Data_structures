class Node:
    def __init__(self,value):
        self.Node = value
        self.Next = None

head = Node(1)

print("the value at the head of the node is: " + str(head.Node))